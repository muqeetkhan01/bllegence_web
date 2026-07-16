import test from "node:test";
import assert from "node:assert/strict";
import {
  canAccessSchool,
  canAccessStudent,
  generateRollNumber,
  generateSchoolAdminEmail,
  generateStudentEmail,
  schoolCodeFromNickname,
} from "./identity.mjs";

const school = {
  id: "school_1",
  name: "Division Public School",
  nickname: "DPS",
};

test("generates readable school codes and account emails", () => {
  assert.equal(schoolCodeFromNickname("DPS", "Division Public School"), "DPS");
  assert.equal(
    generateSchoolAdminEmail({ school }),
    "admin@DPS.com"
  );
  assert.equal(
    generateStudentEmail({ fullName: "Abdul Muqeet", school }),
    "Abdul.Muqeet@DPS.com"
  );
});

test("generates unique readable student roll numbers", () => {
  assert.equal(
    generateRollNumber({ serial: 1, gradeName: "Grade 7", school }),
    "001-07-DPS"
  );
  assert.equal(
    generateRollNumber({ serial: 25, gradeName: "Class 12-A", school }),
    "025-12-DPS"
  );
});

test("checks school and student access by role", () => {
  const student = {
    id: "student_1",
    schoolId: "school_1",
    gradeId: "grade_7",
  };

  assert.equal(canAccessSchool({ role: "super-admin" }, "school_2"), true);
  assert.equal(canAccessSchool({ role: "school-admin", schoolId: "school_1" }, "school_2"), false);
  assert.equal(canAccessStudent({ role: "school-admin", schoolId: "school_1" }, student), true);
  assert.equal(canAccessStudent({ role: "teacher", schoolId: "school_1", gradeIds: ["grade_7"] }, student), true);
  assert.equal(canAccessStudent({ role: "teacher", schoolId: "school_1", gradeIds: ["grade_6"] }, student), false);
  assert.equal(canAccessStudent({ role: "parent", schoolId: "school_1", studentIds: ["student_1"] }, student), true);
  assert.equal(canAccessStudent({ role: "student", id: "student_1" }, student), true);
});
