// src/components/Sidebar.jsx
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
    { label: "Students", href: "/teacher-student", icon: "/icons/modules.png" },
    { label: "FAQs", href: "/teacher-faqs", icon: "/icons/faq.png" },
    { label: "Support", href: "/teacher-support", icon: "/icons/support.png" },
  ],
};

function getSidebarItems(role) {
  return sidebarConfig[role] || sidebarConfig.student;
}

function SidebarContent({ onClose, role }) {
  const pathname = usePathname();
  const sidebarItems = useMemo(() => getSidebarItems(role), [role]);

  return (
    <>
      <div className="mb-10 flex flex-col items-center">
        <img src="/vector.png" alt="App logo" className="w-16" />
        <p className="mt-2 text-[10px] font-semibold">Bellegence</p>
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
                  ? "bg-white text-[#A76B3C]"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              <span
                className="block h-5 w-5 shrink-0"
                style={{
                  backgroundColor: isActive
                    ? "#A76B3C"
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

      <Link
        href="/"
        onClick={() => {
          localStorage.removeItem("userRole");
          onClose?.();
        }}
        className="mt-auto flex h-9 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-white transition hover:bg-white/25"
      >
        Logout
      </Link>
    </>
  );
}

export default function Sidebar({ role: roleProp }) {
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState(roleProp || "student");

  useEffect(() => {
    if (roleProp) {
      setRole(roleProp);
      return;
    }

    const storedRole = localStorage.getItem("userRole");
    if (storedRole && sidebarConfig[storedRole]) {
      setRole(storedRole);
    }
  }, [roleProp]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-[70] flex h-11 w-11 items-center justify-center rounded-xl bg-[#A76B3C] text-2xl text-white shadow-lg lg:hidden"
        aria-label="Open sidebar"
      >
        ☰
      </button>

      <aside className="fixed left-[28px] top-[45px] z-50 hidden h-[calc(100vh-90px)] w-[225px] shrink-0 flex-col rounded-[24.53px] bg-[#A76B3C] px-4 py-10 text-white lg:flex">
        <SidebarContent role={role} />
      </aside>

      <div
        className={`fixed inset-0 z-[80] bg-black/40 transition-opacity lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={`fixed left-0 top-0 z-[90] flex h-screen w-[260px] flex-col bg-[#A76B3C] px-4 py-8 text-white transition-transform duration-300 lg:hidden ${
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

        <SidebarContent role={role} onClose={() => setIsOpen(false)} />
      </aside>
    </>
  );
}