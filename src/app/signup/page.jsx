// src/app/signup/page.jsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import InputField from "../../components/ui/InputField";
import PrimaryButton from "../../components/ui/PrimaryButton";
import SocialButton from "../../components/ui/SocialButton";
import Divider from "../../components/ui/Divider";
import {
  PageTitle,
  PageSubtitle,
  FieldLabel,
} from "../../components/ui/Typography";
import StatusNotice from "@/components/auth/StatusNotice";
import { loginWithEmail } from "@/lib/auth/authService";
import { USER_ROLES } from "@/lib/auth/constants.mjs";
import { friendlyAuthError } from "@/lib/auth/errors";
import {
  fetchRegistrationOptions,
  registerManualAccount,
} from "@/lib/auth/registrationService";

const roleOptions = [
  { key: USER_ROLES.STUDENT, label: "Student" },
  { key: USER_ROLES.PARENT, label: "Parent" },
  { key: USER_ROLES.TEACHER, label: "Teacher" },
];

const blankForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: USER_ROLES.STUDENT,
  studentType: "school",
  schoolId: "",
  gradeId: "",
  gradeIds: [],
  studentRollNumbers: "",
  phone: "",
  relationship: "",
  employeeId: "",
  gender: "",
  dateOfBirth: "",
};

const Page = () => {
  const router = useRouter();
  const [form, setForm] = useState(blankForm);
  const [schools, setSchools] = useState([]);
  const [grades, setGrades] = useState([]);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeGrades = useMemo(
    () => grades.filter((grade) => grade.schoolId === form.schoolId),
    [form.schoolId, grades]
  );

  useEffect(() => {
    fetchRegistrationOptions()
      .then((data) => {
        setSchools(data.schools || []);
        setGrades(data.grades || []);
      })
      .catch((error) =>
        setStatus({ type: "error", message: error.message || "Unable to load registration options." })
      );
  }, []);

  const setValue = (key) => (event) => {
    const value = event.target.value;
    setForm((current) => ({
      ...current,
      [key]: value,
      ...(key === "role" ? { schoolId: "", gradeId: "", gradeIds: [], studentRollNumbers: "" } : {}),
      ...(key === "studentType" ? { schoolId: "", gradeId: "" } : {}),
      ...(key === "schoolId" ? { gradeId: "", gradeIds: [] } : {}),
    }));
  };

  const setMultiValue = (key) => (event) => {
    const values = Array.from(event.target.selectedOptions, (option) => option.value);
    setForm((current) => ({ ...current, [key]: values }));
  };

  const submit = async () => {
    if (!form.fullName.trim()) {
      setStatus({ type: "error", message: "Enter your full name." });
      return;
    }
    if (!form.email.trim()) {
      setStatus({ type: "error", message: "Enter your email address." });
      return;
    }
    if (form.password.length < 6) {
      setStatus({ type: "error", message: "Password must be at least 6 characters." });
      return;
    }
    if (form.password !== form.confirmPassword) {
      setStatus({ type: "error", message: "Passwords do not match." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "loading", message: "Creating your CharacterED account..." });

    try {
      const payload = {
        ...form,
        studentRollNumbers: form.studentRollNumbers
          .split(/[,\n]/)
          .map((item) => item.trim())
          .filter(Boolean),
      };

      await registerManualAccount(payload);
      const session = await loginWithEmail({
        email: form.email,
        password: form.password,
        expectedRole: form.role,
      });
      setStatus({ type: "success", message: "Account created. Opening your dashboard..." });
      router.replace(session.homePath);
    } catch (error) {
      setStatus({ type: "error", message: friendlyAuthError(error) });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-6 md:px-6"
      style={{
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        backgroundColor: "#F8EFE8",
      }}
    >
      <div className="flex w-full max-w-[1040px] flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.10)] lg:min-h-[680px] lg:flex-row">
        <div className="relative h-[240px] w-full lg:h-auto lg:w-[46%]">
          <img
            src="/image.png"
            alt="Students using academic portal"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src="/line.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-white/15 lg:bg-gradient-to-r lg:from-black/10 lg:via-transparent lg:to-transparent" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <img src="/logo.png" className="w-14 md:w-16" alt="App logo" />
            <h2 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-white md:text-[20px]">
              CharacterED
            </h2>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8 md:px-10 lg:px-12">
          <div className="w-full max-w-[430px]">
            <PageTitle className="text-[30px] md:text-[34px]">
              Create Account
            </PageTitle>

            <PageSubtitle className="mt-1 text-[14px] leading-6">
              Select the correct role and school details so your dashboard opens with the right data.
            </PageSubtitle>

            <div className="mt-6 grid gap-4">
              <div>
                <FieldLabel className="mb-1.5 text-[14px]">Full Name</FieldLabel>
                <InputField
                  type="text"
                  placeholder="John Veherl"
                  icon="/icons/user.png"
                  value={form.fullName}
                  onChange={setValue("fullName")}
                  className="h-[46px] rounded-full"
                  inputClassName="h-[46px] px-4 py-0 text-[14px] placeholder:text-[#B6B6C2]"
                />
              </div>

              <div>
                <FieldLabel className="mb-1.5 text-[14px]">Email Address</FieldLabel>
                <InputField
                  type="email"
                  placeholder="johnveherl@gmail.com"
                  icon="/icons/email.png"
                  value={form.email}
                  onChange={setValue("email")}
                  className="h-[46px] rounded-full"
                  inputClassName="h-[46px] px-4 py-0 text-[14px] placeholder:text-[#B6B6C2]"
                />
              </div>

              <div>
                <FieldLabel className="mb-1.5 text-[14px]">Select Role</FieldLabel>
                <Select value={form.role} onChange={setValue("role")}>
                  {roleOptions.map((role) => (
                    <option key={role.key} value={role.key}>
                      {role.label}
                    </option>
                  ))}
                </Select>
              </div>

              {form.role === USER_ROLES.STUDENT ? (
                <div>
                  <FieldLabel className="mb-1.5 text-[14px]">Student Type</FieldLabel>
                  <Select value={form.studentType} onChange={setValue("studentType")}>
                    <option value="school">School student</option>
                    <option value="individual">Individual student</option>
                  </Select>
                </div>
              ) : null}

              {form.role !== USER_ROLES.STUDENT || form.studentType === "school" ? (
                <div>
                  <FieldLabel className="mb-1.5 text-[14px]">School</FieldLabel>
                  <Select value={form.schoolId} onChange={setValue("schoolId")}>
                    <option value="">Select school</option>
                    {schools.map((school) => (
                      <option key={school.id} value={school.id}>
                        {school.name}{school.nickname ? ` (${school.nickname})` : ""}
                      </option>
                    ))}
                  </Select>
                </div>
              ) : null}

              {form.role === USER_ROLES.STUDENT && form.studentType === "school" ? (
                <div>
                  <FieldLabel className="mb-1.5 text-[14px]">Grade</FieldLabel>
                  <Select value={form.gradeId} onChange={setValue("gradeId")}>
                    <option value="">Select grade</option>
                    {activeGrades.map((grade) => (
                      <option key={grade.id} value={grade.id}>
                        {grade.name}{grade.section ? `-${grade.section}` : ""} {grade.academicYear ? `· ${grade.academicYear}` : ""}
                      </option>
                    ))}
                  </Select>
                </div>
              ) : null}

              {form.role === USER_ROLES.TEACHER ? (
                <div>
                  <FieldLabel className="mb-1.5 text-[14px]">Assigned Grades</FieldLabel>
                  <select
                    multiple
                    value={form.gradeIds}
                    onChange={setMultiValue("gradeIds")}
                    className="min-h-[96px] w-full rounded-[20px] border border-[#E7D6C6] bg-[#FFF8F2] px-5 py-3 text-[14px] font-medium text-[#6B5B4D] outline-none transition focus:border-[#0B203F] focus:bg-white"
                  >
                    {activeGrades.map((grade) => (
                      <option key={grade.id} value={grade.id}>
                        {grade.name}{grade.section ? `-${grade.section}` : ""} {grade.academicYear ? `· ${grade.academicYear}` : ""}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              {form.role === USER_ROLES.PARENT ? (
                <>
                  <div>
                    <FieldLabel className="mb-1.5 text-[14px]">Relationship</FieldLabel>
                    <InputField
                      type="text"
                      placeholder="Mother, Father, Guardian"
                      icon="/icons/user.png"
                      value={form.relationship}
                      onChange={setValue("relationship")}
                      className="h-[46px] rounded-full"
                      inputClassName="h-[46px] px-4 py-0 text-[14px] placeholder:text-[#B6B6C2]"
                    />
                  </div>
                  <div>
                    <FieldLabel className="mb-1.5 text-[14px]">Student Roll Numbers</FieldLabel>
                    <textarea
                      value={form.studentRollNumbers}
                      onChange={setValue("studentRollNumbers")}
                      placeholder="001-07-DPS, 002-05-DPS"
                      className="min-h-[78px] w-full rounded-[20px] border border-[#E7D6C6] bg-[#FFF8F2] px-5 py-3 text-[14px] font-medium text-[#6B5B4D] outline-none transition placeholder:text-[#B6B6C2] focus:border-[#0B203F] focus:bg-white"
                    />
                  </div>
                </>
              ) : null}

              <div>
                <FieldLabel className="mb-1.5 text-[14px]">Password</FieldLabel>
                <InputField
                  type="password"
                  placeholder="Create your password"
                  icon="/icons/lock.png"
                  variant="filled"
                  value={form.password}
                  onChange={setValue("password")}
                  className="h-[46px] rounded-full"
                  inputClassName="h-[46px] px-4 py-0 text-[14px] placeholder:text-[#B6B6C2]"
                />
              </div>

              <div>
                <FieldLabel className="mb-1.5 text-[14px]">Confirm Password</FieldLabel>
                <InputField
                  type="password"
                  placeholder="Confirm your password"
                  icon="/icons/lock.png"
                  variant="filled"
                  value={form.confirmPassword}
                  onChange={setValue("confirmPassword")}
                  className="h-[46px] rounded-full"
                  inputClassName="h-[46px] px-4 py-0 text-[14px] placeholder:text-[#B6B6C2]"
                />
              </div>
            </div>

            <StatusNotice type={status.type || "info"}>{status.message}</StatusNotice>

            <PrimaryButton
              className="mt-5 h-[44px] rounded-full text-[14px] font-semibold disabled:cursor-not-allowed disabled:opacity-70"
              onClick={submit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating Account..." : "Sign Up"}
            </PrimaryButton>

            <p className="mt-4 text-center text-[14px] font-medium text-[#555555]">
              Already have an account?{" "}
              <Link
                href="/"
                className="font-semibold text-[#0B203F] transition hover:opacity-80"
              >
                Login
              </Link>
            </p>

            <Divider text="Or Sign up with" className="mt-5" />

            <div className="mt-5 flex justify-center gap-3">
              <SocialButton icon="/icons/google.png" alt="Google signup" className="h-11 w-11" />
              <SocialButton icon="/icons/apple.png" alt="Apple signup" className="h-11 w-11" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function Select({ value, onChange, children }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        className="h-[46px] w-full appearance-none rounded-full border border-[#E7D6C6] bg-[#FFF8F2] px-5 pr-12 text-[14px] font-medium text-[#6B5B4D] outline-none transition focus:border-[#0B203F] focus:bg-white"
      >
        {children}
      </select>
      <img
        src="/icons/arrow-down.png"
        alt=""
        className="pointer-events-none absolute right-5 top-1/2 h-[12px] w-[12px] -translate-y-1/2 object-contain opacity-70"
      />
    </div>
  );
}

export default Page;
