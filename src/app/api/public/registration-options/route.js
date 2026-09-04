import { NextResponse } from "next/server";
import { adminDb, assertFirebaseAdminReady } from "@/lib/server/firebaseAdmin";

export async function GET() {
  try {
    assertFirebaseAdminReady();

    const [schoolsSnapshot, gradesSnapshot] = await Promise.all([
      adminDb.collection("schools").get(),
      adminDb.collection("grades").get(),
    ]);

    const schools = schoolsSnapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .filter((school) => (school.status || "active") === "active")
      .sort((left, right) => String(left.name || "").localeCompare(String(right.name || "")))
      .map((school) => ({
        id: school.id,
        name: school.name || school.schoolName || "Unnamed school",
        nickname: school.nickname || school.code || "",
        city: school.city || "",
      }));

    const schoolIds = new Set(schools.map((school) => school.id));
    const grades = gradesSnapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .filter((grade) => schoolIds.has(grade.schoolId) && (grade.status || "active") === "active")
      .sort((left, right) => {
        const schoolCompare = String(left.schoolId || "").localeCompare(String(right.schoolId || ""));
        if (schoolCompare) return schoolCompare;
        return `${left.name || ""}-${left.section || ""}`.localeCompare(`${right.name || ""}-${right.section || ""}`);
      })
      .map((grade) => ({
        id: grade.id,
        schoolId: grade.schoolId,
        name: grade.name || "Grade",
        section: grade.section || "",
        academicYear: grade.academicYear || "",
      }));

    return NextResponse.json({ schools, grades });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Unable to load registration options." },
      { status: 500 }
    );
  }
}
