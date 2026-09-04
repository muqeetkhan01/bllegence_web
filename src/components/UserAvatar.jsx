"use client";

import React from "react";

function initialsFor(profile, fallback = "U") {
  const name =
    profile?.fullName ||
    profile?.name ||
    profile?.displayName ||
    profile?.email ||
    fallback;

  return String(name)
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || fallback;
}

export function profilePhotoUrl(profile) {
  return (
    profile?.photoURL ||
    profile?.profileImageUrl ||
    profile?.photoUrl ||
    profile?.imageUrl ||
    profile?.avatarUrl ||
    ""
  );
}

const UserAvatar = ({
  profile,
  src,
  className = "h-10 w-10",
  textClassName = "text-[13px]",
  alt = "Profile",
}) => {
  const photo = src || profilePhotoUrl(profile);
  const initials = initialsFor(profile);

  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5E4D6] font-semibold text-[#0B203F] ${className}`}
      aria-label={alt}
    >
      {photo ? (
        <img
          src={photo}
          alt={alt}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <span className={textClassName}>{initials}</span>
      )}
    </span>
  );
};

export default UserAvatar;
