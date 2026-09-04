import { NextResponse } from "next/server";
import { adminAuth, adminDb, assertFirebaseAdminReady, FieldValue } from "@/lib/server/firebaseAdmin";
import { USER_ROLES } from "@/lib/auth/constants.mjs";
import { generateRollNumber, normalizeNamePart } from "@/lib/auth/identity.mjs";

const allowedRoles = new Set([USER_ROLES.STUDENT, USER_ROLES.PARENT, USER_ROLES.TEACHER]);

function clean(value) {
  return String(value || "").trim();
}

function cleanEmail(value) {
  return clean(value).toLowerCase();
}

function list(value) {
  return Array.isArray(value) ? value.map(clean).filter(Boolean) : [];
}

function assertEmail(email) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Enter a valid email address.");
  }
}

function assertPassword(password) {
  if (String(password || "").length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }
}

async function loadSchoolAndGrade({ schoolId, gradeId, requireGrade = false }) {
  if (!schoolId) throw new Error("Select a school.");

  const schoolDoc = await adminDb.collection("schools").doc(schoolId).get();
  if (!schoolDoc.exists) throw new Error("Selected school was not found.");
  const school = { id: schoolDoc.id, ...schoolDoc.data() };
  if ((school.status || "active") !== "active") {
    throw new Error("Selected school is not active.");
  }

  if (!gradeId) {
    if (requireGrade) throw new Error("Select a grade.");
    return { school, grade: null };
  }

  const gradeDoc = await adminDb.collection("grades").doc(gradeId).get();
  if (!gradeDoc.exists || gradeDoc.data().schoolId !== schoolId) {
    throw new Error("Selected grade does not belong to this school.");
  }

  return { school, grade: { id: gradeDoc.id, ...gradeDoc.data() } };
}

async function nextRollNumber({ school, grade }) {
  const counterRef = adminDb.collection("studentSerialCounters").doc(`${school.id}_${grade.id}`);
  const serial = await adminDb.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(counterRef);
    const nextSerial = (snapshot.exists ? Number(snapshot.data().nextSerial || 1) : 1);
    transaction.set(
      counterRef,
      {
        schoolId: school.id,
        gradeId: grade.id,
        nextSerial: nextSerial + 1,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
    return nextSerial;
  });

  return generateRollNumber({ serial, gradeName: grade.name, school });
}

async function createAuthProfile({ email, password, displayName }) {
  return adminAuth.createUser({
    email,
    password,
    displayName,
    emailVerified: false,
    disabled: false,
  });
}

async function registerStudent(payload) {
  const fullName = normalizeNamePart(payload.fullName);
  const email = cleanEmail(payload.email);
  const password = String(payload.password || "");
  const studentType = payload.studentType === "individual" ? "individual" : "school";

  if (!fullName) throw new Error("Full name is required.");
  assertEmail(email);
  assertPassword(password);

  let school = null;
  let grade = null;
  let rollNumber = "";

  if (studentType === "school") {
    ({ school, grade } = await loadSchoolAndGrade({
      schoolId: clean(payload.schoolId),
      gradeId: clean(payload.gradeId),
      requireGrade: true,
    }));
    rollNumber = await nextRollNumber({ school, grade });
  }

  const authUser = await createAuthProfile({ email, password, displayName: fullName });
  const student = {
    uid: authUser.uid,
    studentId: authUser.uid,
    fullName,
    name: fullName,
    email,
    role: USER_ROLES.STUDENT,
    studentType,
    isIndividual: studentType === "individual",
    schoolId: school?.id || null,
    schoolName: school?.name || "",
    gradeId: grade?.id || null,
    gradeName: grade?.name || "",
    rollNumber: rollNumber || `IND-${authUser.uid.slice(0, 8).toUpperCase()}`,
    gender: clean(payload.gender),
    dateOfBirth: clean(payload.dateOfBirth),
    parentIds: [],
    assignedTeacherId: "",
    registrationSource: "manual",
    status: "active",
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  const batch = adminDb.batch();
  batch.set(adminDb.collection("users").doc(authUser.uid), student);
  batch.set(adminDb.collection("students").doc(authUser.uid), student);
  if (studentType === "individual") {
    batch.set(adminDb.collection("individualStudents").doc(authUser.uid), student);
  } else {
    batch.set(adminDb.collection("studentRollLookups").doc(`${school.id}_${rollNumber}`), {
      schoolId: school.id,
      rollNumber,
      studentId: authUser.uid,
      fullName,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
  }
  try {
    await batch.commit();
  } catch (error) {
    await adminAuth.deleteUser(authUser.uid).catch(() => {});
    throw error;
  }

  return { user: { uid: authUser.uid, role: USER_ROLES.STUDENT, studentType } };
}

async function registerTeacher(payload) {
  const fullName = normalizeNamePart(payload.fullName);
  const email = cleanEmail(payload.email);
  const password = String(payload.password || "");
  const gradeIds = list(payload.gradeIds);

  if (!fullName) throw new Error("Full name is required.");
  assertEmail(email);
  assertPassword(password);
  if (!gradeIds.length) throw new Error("Select at least one grade.");

  const { school } = await loadSchoolAndGrade({ schoolId: clean(payload.schoolId) });
  const gradeDocs = await Promise.all(gradeIds.map((gradeId) => adminDb.collection("grades").doc(gradeId).get()));
  const grades = gradeDocs.map((doc) => ({ id: doc.id, ...doc.data() }));
  if (grades.some((grade) => !grade.schoolId || grade.schoolId !== school.id)) {
    throw new Error("One or more grades do not belong to this school.");
  }

  const authUser = await createAuthProfile({ email, password, displayName: fullName });
  const teacher = {
    uid: authUser.uid,
    teacherId: authUser.uid,
    fullName,
    name: fullName,
    email,
    role: USER_ROLES.TEACHER,
    schoolId: school.id,
    schoolName: school.name || "",
    gradeIds,
    phone: clean(payload.phone),
    employeeId: clean(payload.employeeId),
    registrationSource: "manual",
    status: "active",
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  const batch = adminDb.batch();
  batch.set(adminDb.collection("users").doc(authUser.uid), teacher);
  batch.set(adminDb.collection("teachers").doc(authUser.uid), teacher);
  gradeIds.forEach((gradeId) => {
    batch.set(adminDb.collection("teacherGradeAssignments").doc(`${authUser.uid}_${gradeId}`), {
      teacherId: authUser.uid,
      schoolId: school.id,
      gradeId,
      createdAt: FieldValue.serverTimestamp(),
    });
  });
  try {
    await batch.commit();
  } catch (error) {
    await adminAuth.deleteUser(authUser.uid).catch(() => {});
    throw error;
  }

  return { user: { uid: authUser.uid, role: USER_ROLES.TEACHER } };
}

async function registerParent(payload) {
  const fullName = normalizeNamePart(payload.fullName);
  const email = cleanEmail(payload.email);
  const password = String(payload.password || "");
  const rollNumbers = list(payload.studentRollNumbers);

  if (!fullName) throw new Error("Full name is required.");
  assertEmail(email);
  assertPassword(password);
  if (!rollNumbers.length) throw new Error("Enter at least one student roll number.");

  const { school } = await loadSchoolAndGrade({ schoolId: clean(payload.schoolId) });
  const snapshots = await Promise.all(
    rollNumbers.map((rollNumber) =>
      adminDb
        .collection("students")
        .where("schoolId", "==", school.id)
        .where("rollNumber", "==", rollNumber)
        .limit(1)
        .get()
    )
  );
  const students = snapshots.flatMap((snapshot) =>
    snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  );
  if (students.length !== rollNumbers.length) {
    throw new Error("One or more student roll numbers were not found in this school.");
  }

  const authUser = await createAuthProfile({ email, password, displayName: fullName });
  const studentIds = students.map((student) => student.id);
  const parent = {
    uid: authUser.uid,
    parentId: authUser.uid,
    fullName,
    name: fullName,
    email,
    role: USER_ROLES.PARENT,
    schoolId: school.id,
    schoolName: school.name || "",
    studentIds,
    relationship: clean(payload.relationship),
    phone: clean(payload.phone),
    registrationSource: "manual",
    status: "active",
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  };

  const batch = adminDb.batch();
  batch.set(adminDb.collection("users").doc(authUser.uid), parent);
  batch.set(adminDb.collection("parents").doc(authUser.uid), parent);
  students.forEach((student) => {
    batch.set(adminDb.collection("parentStudentLinks").doc(`${authUser.uid}_${student.id}`), {
      parentId: authUser.uid,
      studentId: student.id,
      schoolId: school.id,
      createdAt: FieldValue.serverTimestamp(),
    });
    batch.update(adminDb.collection("students").doc(student.id), {
      parentIds: FieldValue.arrayUnion(authUser.uid),
      updatedAt: FieldValue.serverTimestamp(),
    });
    batch.update(adminDb.collection("users").doc(student.id), {
      parentIds: FieldValue.arrayUnion(authUser.uid),
      updatedAt: FieldValue.serverTimestamp(),
    });
  });
  try {
    await batch.commit();
  } catch (error) {
    await adminAuth.deleteUser(authUser.uid).catch(() => {});
    throw error;
  }

  return { user: { uid: authUser.uid, role: USER_ROLES.PARENT } };
}

export async function POST(request) {
  let authUserId = "";

  try {
    assertFirebaseAdminReady();
    const payload = await request.json();
    const role = clean(payload.role);
    if (!allowedRoles.has(role)) {
      throw new Error("Select student, parent, or teacher.");
    }

    let result;
    if (role === USER_ROLES.STUDENT) result = await registerStudent(payload);
    if (role === USER_ROLES.TEACHER) result = await registerTeacher(payload);
    if (role === USER_ROLES.PARENT) result = await registerParent(payload);
    authUserId = result?.user?.uid || "";

    return NextResponse.json(result);
  } catch (error) {
    if (authUserId) {
      await adminAuth.deleteUser(authUserId).catch(() => {});
    }

    const status = error.code === "auth/email-already-exists" ? 409 : 400;
    return NextResponse.json(
      { error: error.message || "Registration failed." },
      { status }
    );
  }
}
