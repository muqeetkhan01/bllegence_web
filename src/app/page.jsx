// src/app/page.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import InputField from "../components/ui/InputField";
import PrimaryButton from "../components/ui/PrimaryButton";
import SocialButton from "../components/ui/SocialButton";
import Divider from "../components/ui/Divider";
import StatusNotice from "../components/auth/StatusNotice";
import { loginWithEmail } from "@/lib/auth/authService";
import { ROLE_HOME_PATHS, USER_ROLES } from "@/lib/auth/constants.mjs";
import { friendlyAuthError } from "@/lib/auth/errors";
import {
  PageTitle,
  PageSubtitle,
  FieldLabel,
} from "../components/ui/Typography";

const roleOptions = [
  { key: USER_ROLES.STUDENT, label: "Student", home: "/student-home" },
  { key: USER_ROLES.PARENT, label: "Parent", home: "/parent-home" },
  { key: USER_ROLES.TEACHER, label: "Teacher", home: "/teacher-home" },
];

const Page = () => {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState(USER_ROLES.STUDENT);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!email.trim()) {
      setStatus({ type: "error", message: "Please enter your email address." });
      return;
    }

    if (!password) {
      setStatus({ type: "error", message: "Please enter your password." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "loading", message: "Signing you in and checking access..." });

    try {
      const result = await loginWithEmail({
        email,
        password,
        expectedRole: selectedRole,
      });
      setStatus({ type: "success", message: "Login successful. Opening your dashboard..." });
      router.push(result.homePath || ROLE_HOME_PATHS[selectedRole]);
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
      <div className="flex w-full max-w-[1040px] flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.10)] lg:min-h-[660px] lg:flex-row">
        <div className="relative h-[260px] w-full lg:h-auto lg:w-[46%]">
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
          <div className="w-full max-w-[390px]">
            <PageTitle>Academic Portal</PageTitle>
            <PageSubtitle>
              Please enter your credentials to continue.
            </PageSubtitle>

            <div className="mt-6">
              <FieldLabel>Email Address</FieldLabel>
              <InputField
                type="email"
                placeholder="johnveherl@gmail.com"
                icon="/icons/email.png"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-[46px] rounded-full"
                inputClassName="h-[46px] px-4 py-0 text-[14px] placeholder:text-[#B6B6C2]"
              />
            </div>

            <div className="mt-4">
              <FieldLabel>Password</FieldLabel>
              <InputField
                type="password"
                placeholder="Enter your password"
                icon="/icons/lock.png"
                variant="filled"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="h-[46px] rounded-full"
                inputClassName="h-[46px] px-4 py-0 text-[14px] placeholder:text-[#B6B6C2]"
                rightIcon={
                  <img
                    src="/icons/eye.png"
                    className="h-4 w-4 cursor-pointer opacity-70"
                    alt="Toggle password visibility"
                  />
                }
              />
            </div>

            <div className="mt-4">
              <FieldLabel>Select Role</FieldLabel>
              <div className="relative">
                <select
                  value={selectedRole}
                  onChange={(event) => setSelectedRole(event.target.value)}
                  className="h-[46px] w-full appearance-none rounded-full border border-[#E7D6C6] bg-[#FFF8F2] px-5 pr-12 text-[14px] font-medium text-[#6B5B4D] outline-none transition focus:border-[#0B203F] focus:bg-white"
                >
                  {roleOptions.map((role) => (
                    <option key={role.key} value={role.key}>
                      {role.label}
                    </option>
                  ))}
                </select>

                <img
                  src="/icons/arrow-down.png"
                  alt="Open role dropdown"
                  className="pointer-events-none absolute right-5 top-1/2 h-[12px] w-[12px] -translate-y-1/2 object-contain opacity-70"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <label className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#555555]">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 accent-[#0B203F]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="text-[13px] font-semibold text-[#0B203F] transition hover:opacity-80"
              >
                Forgot Password?
              </button>
            </div>

            <PrimaryButton
              className="mt-5 h-[44px] rounded-full text-[14px] font-semibold"
              onClick={handleLogin}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </PrimaryButton>

            <StatusNotice type={status.type}>{status.message}</StatusNotice>

            <p className="mt-4 text-center text-[14px] font-medium text-[#555555]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[#0B203F] transition hover:opacity-80"
              >
                Sign Up
              </Link>
            </p>

            <div className="mt-5">
              <Divider text="Or Sign in with" />
            </div>

            <div className="mt-5 flex justify-center gap-3">
              <SocialButton icon="/icons/google.png" alt="Google login" />
              <SocialButton icon="/icons/apple.png" alt="Apple login" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
