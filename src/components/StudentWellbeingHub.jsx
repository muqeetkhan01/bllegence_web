"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { readEntries, todayEntry } from "@/lib/wellbeing";

export default function StudentWellbeingHub() {
  const [today, setToday] = useState(null);

  useEffect(() => {
    const refresh = () => setToday(todayEntry(readEntries()));
    refresh();
    window.addEventListener("bllegance-wellbeing-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("bllegance-wellbeing-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return (
    <section className="mb-7 grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(360px,0.75fr)]">
      <Link
        href="/daily-check-in"
        className="wellbeing-enter group relative min-h-[250px] overflow-hidden rounded-[28px] border border-[#B58C56]/35 bg-gradient-to-br from-[#07162C] to-[#0B203F] p-6 text-white shadow-[0_18px_42px_rgba(11,32,63,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(11,32,63,0.26)] sm:p-8"
      >
        <div className="relative z-10 flex h-full items-center gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold tracking-[0.2em] text-[#B58C56]">
              {today ? "TODAY’S CHECK-IN" : "YOUR DAILY CHECK-IN"}
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-extrabold leading-tight sm:text-[38px]">
              {today
                ? `You’re feeling ${today.mood.label.toLowerCase()}`
                : "How are you feeling today?"}
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
              {today
                ? `Energy ${today.energy}/10 · Confidence ${today.confidence}/10`
                : "Take 30 seconds to notice what you need."}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#0B203F] transition group-hover:gap-3">
              {today ? "Update check-in" : "Start check-in"}
              <ArrowRight size={17} strokeWidth={2.5} />
            </span>
          </div>

          <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-6xl sm:flex">
            {today?.mood.emoji ?? "🌤️"}
          </div>
        </div>
        <div className="absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-white/10 blur-sm" />
      </Link>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
        <Link
          href="/wellbeing-insights"
          className="group flex min-h-[116px] items-center gap-4 rounded-[24px] border border-[#B58C56]/35 bg-[#0B203F] p-5 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#B58C56]">
            <CalendarDays size={27} />
          </span>
          <span className="min-w-0 flex-1">
            <strong className="block text-base font-extrabold text-white">
              Mood & Growth
            </strong>
            <span className="mt-1 block text-xs text-white/68">
              Calendar · weekly insights · score
            </span>
          </span>
          <ArrowRight className="text-[#B58C56] transition group-hover:translate-x-1" size={19} />
        </Link>

        <Link
          href="/daily-excellence"
          className="group flex min-h-[116px] items-center gap-4 rounded-[24px] border border-[#B58C56]/35 bg-[#0B203F] p-5 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#B58C56]">
            <Sparkles size={27} />
          </span>
          <span className="min-w-0 flex-1">
            <strong className="block text-base font-extrabold text-white">
              Daily Excellence
            </strong>
            <span className="mt-1 block text-xs text-white/68">
              Build thoughtful habits
            </span>
          </span>
          <ArrowRight className="text-[#B58C56] transition group-hover:translate-x-1" size={19} />
        </Link>
      </div>
    </section>
  );
}
