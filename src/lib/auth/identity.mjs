export function normalizeNamePart(value) {
  return String(value || "")
    .trim()
    .replace(/[^\p{L}\p{N}\s.-]/gu, "")
    .replace(/\s+/g, " ");
}

export function schoolCodeFromNickname(nickname, schoolName = "") {
  const source = nickname || schoolName;
  const cleaned = String(source)
    .trim()
    .replace(/[^a-zA-Z0-9\s]/g, " ");

  if (!cleaned) {
    throw new Error("A school nickname or name is required.");
  }

  const words = cleaned.split(/\s+/).filter(Boolean);
  const code =
    words.length === 1
      ? words[0].slice(0, 6)
      : words.map((word) => word[0]).join("");

  return code.toUpperCase();
}

export function emailDomainFromSchool(school) {
  const code = schoolCodeFromNickname(school.nickname, school.name);
  return `${code}.com`;
}

export function generateStudentEmail({ fullName, school }) {
  const parts = normalizeNamePart(fullName)
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length < 2) {
    throw new Error("Student full name must include first and last name.");
  }

  const first = parts[0];
  const last = parts.slice(1).join(".");

  return `${first}.${last}@${emailDomainFromSchool(school)}`;
}

export function generateSchoolAdminEmail({ school }) {
  return `admin@${emailDomainFromSchool(school)}`;
}

export function gradeNumberForRollNumber(gradeName) {
  const numericMatch = String(gradeName || "").match(/\d+/);
  if (!numericMatch) {
    throw new Error("Grade name must contain a number for roll number generation.");
  }

  return numericMatch[0].padStart(2, "0");
}

export function generateRollNumber({ serial, gradeName, school }) {
  const numericSerial = Number(serial);
  if (!Number.isInteger(numericSerial) || numericSerial < 1) {
    throw new Error("Student serial must be a positive integer.");
  }

  const serialPart = String(numericSerial).padStart(3, "0");
  const gradePart = gradeNumberForRollNumber(gradeName);
  const schoolPart = schoolCodeFromNickname(school.nickname, school.name);

  return `${serialPart}-${gradePart}-${schoolPart}`;
}

export function canAccessSchool(user, schoolId) {
  if (!user) return false;
  if (user.role === "super-admin") return true;
  return Boolean(schoolId && user.schoolId === schoolId);
}

export function canAccessStudent(user, student) {
  if (!user || !student) return false;
  if (user.role === "super-admin") return true;
  if (user.role === "school-admin") return user.schoolId === student.schoolId;
  if (user.role === "teacher") {
    return (
      user.schoolId === student.schoolId &&
      Array.isArray(user.gradeIds) &&
      user.gradeIds.includes(student.gradeId)
    );
  }
  if (user.role === "parent") {
    return (
      user.schoolId === student.schoolId &&
      Array.isArray(user.studentIds) &&
      user.studentIds.includes(student.id)
    );
  }
  if (user.role === "student") {
    return user.id === student.id || user.studentId === student.id;
  }

  return false;
}
