export const USER_ROLES = Object.freeze({
  SUPER_ADMIN: "super-admin",
  SCHOOL_ADMIN: "school-admin",
  TEACHER: "teacher",
  PARENT: "parent",
  STUDENT: "student",
});

export const DEFAULT_ACCOUNT_PASSWORD = "PAK0000??22";

export const ROLE_HOME_PATHS = Object.freeze({
  [USER_ROLES.SUPER_ADMIN]: "/",
  [USER_ROLES.SCHOOL_ADMIN]: "/",
  [USER_ROLES.TEACHER]: "/teacher-home",
  [USER_ROLES.PARENT]: "/parent-home",
  [USER_ROLES.STUDENT]: "/student-home",
});
