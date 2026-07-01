// src/app/profile/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";

const InputField = ({ label, placeholder, type = "text" }) => {
  return (
    <div>
      <label className="mb-[12px] block text-[15px] font-[600] leading-none text-[#19162F]">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="h-[52px] w-full rounded-full bg-white px-[30px] text-[14px] font-[400] text-[#19162F] shadow-sm outline-none placeholder:text-[#A7A2AB]"
      />
    </div>
  );
};

const EditProfile = ({ onChangePassword }) => {
  return (
    <>
      <div className="mb-[38px] flex h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
          Edit Profile
        </h2>
      </div>

      <section className="relative">
        <button
          type="button"
          onClick={onChangePassword}
          className="absolute right-0 top-[-2px] hidden h-[42px] w-[206px] items-center justify-center rounded-full bg-[#282828] text-[16px] font-[600] leading-none text-white lg:flex"
        >
          Change Password
        </button>

        <div className="relative mb-[34px] h-[154px] w-[154px]">
          <div className="h-[154px] w-[154px] overflow-hidden rounded-full border-2 border-[#A76B3C] bg-white">
            <img
              src="/profile.png"
              alt="User profile"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <button
            type="button"
            className="absolute bottom-[18px] right-[2px] flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#A76B3C]"
            aria-label="Change profile photo"
          >
            <img
              src="/icons/camera.png"
              alt=""
              className="h-[15px] w-[15px] object-contain"
            />
          </button>
        </div>

        <button
          type="button"
          onClick={onChangePassword}
          className="mb-[34px] flex h-[42px] w-[206px] items-center justify-center rounded-full bg-[#282828] text-[16px] font-[600] leading-none text-white lg:hidden"
        >
          Change Password
        </button>

        <form className="w-full max-w-[735px]">
          <div className="grid grid-cols-1 gap-x-[40px] gap-y-[26px] md:grid-cols-2">
            <InputField label="Name" placeholder="Enter name" />

            <InputField
              label="Email Address"
              placeholder="Enter email"
              type="email"
            />
          </div>

          <button
            type="submit"
            className="mt-[42px] flex h-[42px] w-[172px] items-center justify-center rounded-full bg-[#A76B3C] text-[17px] font-[600] leading-none text-white"
          >
            Save
          </button>
        </form>
      </section>
    </>
  );
};

const ChangePassword = () => {
  return (
    <>
      <div className="mb-[38px] flex h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
          Change Password
        </h2>
      </div>

      <form className="w-full max-w-[735px]">
        <div className="w-full max-w-[350px]">
          <InputField
            label="Old Password"
            placeholder="Enter your password"
            type="password"
          />
        </div>

        <div className="mt-[28px] grid grid-cols-1 gap-x-[26px] gap-y-[26px] md:grid-cols-2">
          <InputField
            label="New Password"
            placeholder="Enter your password"
            type="password"
          />

          <InputField
            label="Confirm Password"
            placeholder="Enter your password"
            type="password"
          />
        </div>

        <button
          type="submit"
          className="mt-[38px] flex h-[42px] w-[172px] items-center justify-center rounded-full bg-[#A76B3C] text-[17px] font-[600] leading-none text-white"
        >
          Save
        </button>
      </form>
    </>
  );
};

const ProfilePage = () => {
  const [activeView, setActiveView] = useState("profile");

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#7C6A9A] sm:text-[18px]">
              Good Morning Sarah ☀️
            </p>

            <h1 className="text-[22px] font-[600] leading-[30px] text-[#A46532] sm:text-[24px]">
              Grade 2 Student
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <NotificationDropdown />
            <Profilebutton />
          </div>
        </header>

        {activeView === "password" ? (
          <ChangePassword />
        ) : (
          <EditProfile onChangePassword={() => setActiveView("password")} />
        )}
      </section>
    </main>
  );
};

export default ProfilePage;