"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Profilebutton from "@/components/Profilebutton";

export default function WellbeingShell({ title, subtitle, children }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]">
      <Sidebar />
      <section className="mx-auto w-full max-w-[1500px] lg:ml-[252px] lg:w-[calc(100%-252px)] lg:max-w-none lg:pr-[28px]">
        <header className="mb-7 flex items-center gap-3 sm:gap-4">
          <Link
            href="/student-home"
            aria-label="Back to student home"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0B203F] shadow-sm transition hover:-translate-x-0.5 hover:shadow-md"
          >
            <ArrowLeft size={21} />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-xl font-extrabold text-[#0B203F] sm:text-2xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-xs text-[#969AA8] sm:text-sm">{subtitle}</p>
            )}
          </div>
          <div className="hidden sm:block">
            <Profilebutton />
          </div>
        </header>
        {children}
      </section>
    </main>
  );
}
