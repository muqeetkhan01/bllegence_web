// src/components/Sidebar.jsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { ROLE_HOME_PATHS, USER_ROLES } from "@/lib/auth/constants.mjs";

const sidebarConfig = {
  parent: [
    { label: "Home", href: "/parent-home", icon: "/icons/home.png" },
    { label: "Progress", href: "/parent-progress", icon: "/icons/progress.png" },
    { label: "Reports", href: "/parent-reports", icon: "/icons/progress.png" },
    { label: "Meetings", href: "/parent-meetings", icon: "/icons/certificates.png" },
    { label: "FAQs", href: "/parent-faqs", icon: "/icons/faq.png" },
    { label: "Support", href: "/parent-support", icon: "/icons/support.png" },
  ],
  student: [
    { label: "Home", href: "/student-home", icon: "/icons/home.png" },
    { label: "Modules", href: "/modules", icon: "/icons/modules.png" },
    { label: "Smart Coach", href: "/smart-coach", icon: "/icons/smart-coach.png" },
    { label: "Progress", href: "/progress", icon: "/icons/progress.png" },
    { label: "Certificates", href: "/certificates", icon: "/icons/certificates.png" },
    { label: "FAQs", href: "/faqs", icon: "/icons/faq.png" },
    { label: "Support", href: "/support", icon: "/icons/support.png" },
  ],
  teacher: [
    { label: "Home", href: "/teacher-home", icon: "/icons/home.png" },
    { label: "FAQs", href: "/teacher-faqs", icon: "/icons/faq.png" },
    { label: "Support", href: "/teacher-support", icon: "/icons/support.png" },
  ],
};

function getSidebarItems(role) {
  return sidebarConfig[role] || sidebarConfig.student;
}

function getExpectedRole(pathname) {
  if (pathname.startsWith("/parent-")) return USER_ROLES.PARENT;
  if (pathname.startsWith("/teacher-")) return USER_ROLES.TEACHER;
  if (pathname === "/profile") return null;
  return USER_ROLES.STUDENT;
}

function SidebarContent({ onClose, role, onLogout }) {
  const pathname = usePathname();
  const sidebarItems = useMemo(() => getSidebarItems(role), [role]);

  return (
    <>
      <div className="mb-10 flex flex-col items-center">
        <img src="/logo.png" alt="App logo" className="w-16" />
        <p className="mt-2 text-[10px] font-semibold">CharacterED</p>
      </div>

      <nav className="flex flex-1 flex-col gap-4">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex h-9 items-center gap-4 rounded-full px-6 text-sm font-semibold transition ${
                isActive
                  ? "bg-white text-[#0B203F]"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              <span
                className="block h-5 w-5 shrink-0"
                style={{
                  backgroundColor: isActive
                    ? "#0B203F"
                    : "rgba(255,255,255,0.55)",
                  WebkitMask: `url(${item.icon}) center / contain no-repeat`,
                  mask: `url(${item.icon}) center / contain no-repeat`,
                }}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={async () => {
          await onLogout?.();
          onClose?.();
        }}
        className="mt-auto flex h-9 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-white transition hover:bg-white/25"
      >
        Logout
      </button>
    </>
  );
}

export default function Sidebar({ role: roleProp }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { firebaseUser, profile, isAuthLoading, logout } = useAuth();
  const role = useMemo(() => {
    if (roleProp) return roleProp;
    if (profile?.role && sidebarConfig[profile.role]) return profile.role;
    if (typeof window !== "undefined") {
      const storedRole = localStorage.getItem("userRole");
      if (storedRole && sidebarConfig[storedRole]) return storedRole;
    }
    return "student";
  }, [profile, roleProp]);

  useEffect(() => {
    if (isAuthLoading) return;

    if ((!firebaseUser && !profile?.isDemo) || !profile) {
      router.replace("/");
      return;
    }

    if (profile.role === USER_ROLES.SUPER_ADMIN || profile.role === USER_ROLES.SCHOOL_ADMIN) {
      router.replace("/");
      return;
    }

    const expectedRole = getExpectedRole(pathname);
    if (expectedRole && profile.role !== expectedRole) {
      router.replace(ROLE_HOME_PATHS[profile.role] || "/");
    }
  }, [firebaseUser, isAuthLoading, pathname, profile, router]);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-[70] flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B203F] text-2xl text-white shadow-lg lg:hidden"
        aria-label="Open sidebar"
      >
        ☰
      </button>

      <aside className="fixed left-[28px] top-[45px] z-50 hidden h-[calc(100vh-90px)] w-[225px] shrink-0 flex-col rounded-[24.53px] bg-[#0B203F] px-4 py-10 text-white lg:flex">
        <SidebarContent role={role} onLogout={handleLogout} />
      </aside>

      <div
        className={`fixed inset-0 z-[80] bg-black/40 transition-opacity lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={`fixed left-0 top-0 z-[90] flex h-screen w-[260px] flex-col bg-[#0B203F] px-4 py-8 text-white transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-xl"
          aria-label="Close sidebar"
        >
          ×
        </button>

        <SidebarContent
          role={role}
          onClose={() => setIsOpen(false)}
          onLogout={handleLogout}
        />
      </aside>
    </>
  );
}
