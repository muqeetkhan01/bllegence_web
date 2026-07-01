// src/app/page.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import InputField from "../components/ui/InputField";
import PrimaryButton from "../components/ui/PrimaryButton";
import SocialButton from "../components/ui/SocialButton";
import Divider from "../components/ui/Divider";
import {
  PageTitle,
  PageSubtitle,
  FieldLabel,
} from "../components/ui/Typography";

const roleOptions = [
  { key: "student", label: "Student", home: "/student-home" },
  { key: "parent", label: "Parent", home: "/parent-home" },
  { key: "teacher", label: "Teacher", home: "/teacher-home" },
];

const Page = () => {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState("student");

  const handleStaticLogin = () => {
    const selectedRoleConfig =
      roleOptions.find((role) => role.key === selectedRole) || roleOptions[0];

    localStorage.setItem("userRole", selectedRoleConfig.key);
    router.push(selectedRoleConfig.home);
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-6 md:px-6"
      style={{
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        backgroundColor: "#D39A67",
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
            <img src="/vector.png" className="w-14 md:w-16" alt="App logo" />
            <h2 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-white md:text-[20px]">
              Bellegence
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
                  className="h-[46px] w-full appearance-none rounded-full border border-[#E7D6C6] bg-[#FFF8F2] px-5 pr-12 text-[14px] font-medium text-[#6B5B4D] outline-none transition focus:border-[#B07340] focus:bg-white"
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
                  className="h-4 w-4 accent-[#B07340]"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="text-[13px] font-semibold text-[#B07340] transition hover:opacity-80"
              >
                Forgot Password?
              </button>
            </div>

            <PrimaryButton
              className="mt-5 h-[44px] rounded-full text-[14px] font-semibold"
              onClick={handleStaticLogin}
            >
              Login
            </PrimaryButton>

            <p className="mt-4 text-center text-[14px] font-medium text-[#555555]">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[#B07340] transition hover:opacity-80"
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