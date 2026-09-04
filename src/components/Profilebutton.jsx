// src/components/Profilebutton.jsx
"use client";

import Link from "next/link";
import React from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import UserAvatar from "@/components/UserAvatar";

const Profilebutton = () => {
  const { profile } = useAuth();

  return (
    <Link
      href="/profile"
      className="block h-10 w-10 overflow-hidden rounded-[13px] border-2 border-white bg-white shadow-sm"
      aria-label="Open profile"
    >
      <UserAvatar profile={profile} className="h-full w-full rounded-[11px]" />
    </Link>
  );
};

export default Profilebutton;
