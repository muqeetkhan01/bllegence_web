// src/components/Profilebutton.jsx
"use client";

import Link from "next/link";
import React from "react";

const Profilebutton = () => {
  return (
    <Link
      href="/profile"
      className="block h-10 w-10 overflow-hidden rounded-[13px] border-2 border-white bg-white shadow-sm"
      aria-label="Open profile"
    >
      <img
        src="/avatar.png"
        alt="Profile"
        className="h-full w-full scale-110 object-cover object-center"
      />
    </Link>
  );
};

export default Profilebutton;