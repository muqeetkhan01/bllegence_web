// src/app/profile/page.jsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import UserAvatar, { profilePhotoUrl } from "@/components/UserAvatar";
import { useAuth } from "@/components/auth/AuthProvider";
import { db, uploadUserProfilePhoto } from "@/lib/auth/firebaseClient";
import { useLearningData } from "@/lib/useLearningData";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";

const InputField = ({
  label,
  placeholder,
  type = "text",
  value = "",
  onChange,
  readOnly = false,
}) => {
  return (
    <div>
      <label className="mb-[12px] block text-[15px] font-[600] leading-none text-[#0B203F]">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        className="h-[52px] w-full rounded-full bg-white px-[30px] text-[14px] font-[400] text-[#0B203F] shadow-sm outline-none placeholder:text-[#A7A2AB] read-only:text-[#0B203F]"
      />
    </div>
  );
};

const EditProfile = ({ onChangePassword, profile, setProfile }) => {
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({ displayName: "", email: "", photoURL: "" });
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  useEffect(() => {
    setForm({
      displayName: profile?.fullName || profile?.name || profile?.displayName || "",
      email: profile?.email || "",
      photoURL: profilePhotoUrl(profile),
    });
    setSelectedFile(null);
    setStatus({ type: "idle", message: "" });
  }, [profile]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus({ type: "error", message: "Please select an image file." });
      return;
    }

    setSelectedFile(file);
    setForm((current) => ({ ...current, photoURL: URL.createObjectURL(file) }));
    setStatus({ type: "idle", message: "" });
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!profile?.id) {
      setStatus({ type: "error", message: "Sign in again to update your profile." });
      return;
    }

    setStatus({ type: "loading", message: "Saving profile..." });

    try {
      const nextName = form.displayName.trim();
      let photoURL = profilePhotoUrl(profile);

      if (selectedFile) {
        photoURL = await uploadUserProfilePhoto(selectedFile, profile.id);
      }

      const update = {
        fullName: nextName,
        name: nextName,
        displayName: nextName,
        photoURL,
        profileImageUrl: photoURL,
        updatedAt: serverTimestamp(),
      };

      await updateDoc(doc(db, "users", profile.id), update);

      const nextProfile = {
        ...profile,
        ...update,
        updatedAt: new Date().toISOString(),
      };
      setProfile(nextProfile);
      localStorage.setItem("authUserProfile", JSON.stringify(nextProfile));
      window.dispatchEvent(new Event("authProfileChanged"));
      setSelectedFile(null);
      setForm((current) => ({ ...current, photoURL }));
      setStatus({ type: "success", message: "Profile updated." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Unable to save profile." });
    }
  };

  return (
    <>
      <div className="mb-[38px] flex h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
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
          <div className="h-[154px] w-[154px] overflow-hidden rounded-full border-2 border-[#0B203F] bg-white">
            <UserAvatar
              profile={profile}
              src={form.photoURL}
              className="h-full w-full"
              textClassName="text-[42px]"
              alt="User profile"
            />
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-[18px] right-[2px] flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#0B203F]"
            aria-label="Change profile photo"
          >
            <img
              src="/icons/camera.png"
              alt=""
              className="h-[15px] w-[15px] object-contain"
            />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <button
          type="button"
          onClick={onChangePassword}
          className="mb-[34px] flex h-[42px] w-[206px] items-center justify-center rounded-full bg-[#282828] text-[16px] font-[600] leading-none text-white lg:hidden"
        >
          Change Password
        </button>

        <form className="w-full max-w-[735px]" onSubmit={handleSave}>
          <div className="grid grid-cols-1 gap-x-[40px] gap-y-[26px] md:grid-cols-2">
            <InputField
              label="Name"
              placeholder="Enter name"
              value={form.displayName}
              onChange={(event) =>
                setForm((current) => ({ ...current, displayName: event.target.value }))
              }
            />

            <InputField
              label="Email Address"
              placeholder="Enter email"
              type="email"
              value={form.email}
              readOnly
            />
          </div>

          {status.message ? (
            <div
              className={`mt-[24px] rounded-[16px] px-5 py-4 text-[14px] font-semibold ${
                status.type === "error"
                  ? "bg-[#FDECE8] text-[#A7442F]"
                  : status.type === "success"
                    ? "bg-[#EAF8F0] text-[#2E8C5D]"
                    : "bg-white text-[#0B203F]"
              }`}
            >
              {status.message}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="mt-[42px] flex h-[42px] w-[172px] items-center justify-center rounded-full bg-[#0B203F] text-[17px] font-[600] leading-none text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status.type === "loading" ? "Saving..." : "Save"}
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
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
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
          className="mt-[38px] flex h-[42px] w-[172px] items-center justify-center rounded-full bg-[#0B203F] text-[17px] font-[600] leading-none text-white"
        >
          Save
        </button>
      </form>
    </>
  );
};

const ProfilePage = () => {
  const [activeView, setActiveView] = useState("profile");
  const { profile, setProfile } = useAuth();
  const learning = useLearningData();

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>

            <h1 className="text-[22px] font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
              {learning.gradeLabel || profile?.role || "Profile"}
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
          <EditProfile
            onChangePassword={() => setActiveView("password")}
            profile={profile}
            setProfile={setProfile}
          />
        )}
      </section>
    </main>
  );
};

export default ProfilePage;
