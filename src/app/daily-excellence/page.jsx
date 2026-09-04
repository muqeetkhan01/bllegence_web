"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import WellbeingShell from "@/components/WellbeingShell";
import {
  excellenceCategories,
  readExcellenceItems,
  writeExcellenceItems,
} from "@/lib/wellbeing";

export default function DailyExcellencePage() {
  const [completed, setCompleted] = useState([]);
  const [openCategories, setOpenCategories] = useState(["cognitive"]);

  useEffect(() => {
    const refresh = () => setCompleted(readExcellenceItems());
    refresh();
  }, []);

  const total = useMemo(
    () => excellenceCategories.reduce((sum, category) => sum + category.items.length, 0),
    [],
  );
  const progress = Math.round((completed.length / total) * 100);

  const toggleItem = (id) => {
    setCompleted((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      writeExcellenceItems(next);
      return next;
    });
  };

  const toggleCategory = (id) => {
    setOpenCategories((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <WellbeingShell title="Daily Excellence" subtitle="The question is not what you did, but who you’re becoming">
      <section className="wellbeing-enter rounded-[28px] border border-[#B58C56]/35 bg-gradient-to-br from-[#07162C] to-[#0B203F] p-6 text-white shadow-[0_18px_42px_rgba(11,32,63,0.2)] sm:p-8">
        <div className="flex items-center gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#B58C56]">WHO AM I BECOMING?</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">Build excellence one action at a time.</h2>
            <p className="mt-3 text-sm text-white/90 sm:text-base">
              {completed.length ? `${completed.length} thoughtful actions completed today.` : "Choose a few actions that matter today."}
            </p>
          </div>
          <div className="relative hidden h-32 w-32 shrink-0 sm:block">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round" pathLength="100" strokeDasharray={`${progress} 100`} className="transition-all duration-700" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-xl font-extrabold">{progress}%</span>
          </div>
        </div>
      </section>

      <div className="mt-7 flex items-center justify-between gap-4">
        <h2 className="text-xl font-extrabold text-[#0B203F] sm:text-2xl">Choose your actions</h2>
        <span className="rounded-full bg-[#F3E2D3] px-4 py-2 text-xs font-extrabold text-[#0B203F]">{completed.length} completed</span>
      </div>

      <div className="mt-5 grid items-start gap-4 xl:grid-cols-2">
        {excellenceCategories.map((category) => {
          const open = openCategories.includes(category.id);
          const count = category.items.filter((_, index) => completed.includes(`${category.id}-${index}`)).length;
          return (
            <section key={category.id} className="overflow-hidden rounded-[24px] bg-white shadow-sm">
              <button type="button" onClick={() => toggleCategory(category.id)} aria-expanded={open} className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-[#FFFCF9] sm:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F6EBE1] text-xl font-extrabold text-[#0B203F]">{category.emoji}</span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-base font-extrabold text-[#0B203F]">{category.title}</strong>
                  <span className="mt-1 block truncate text-xs text-[#969AA8]">{count}/{category.items.length} · {category.subtitle}</span>
                </span>
                <ChevronDown className={`shrink-0 text-[#0B203F] transition-transform duration-300 ${open ? "rotate-180" : ""}`} size={21} />
              </button>

              <div className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="space-y-2 border-t border-[#EEE7DF] p-4 sm:p-5">
                    {category.items.map((item, index) => {
                      const id = `${category.id}-${index}`;
                      const selected = completed.includes(id);
                      return (
                        <button key={id} type="button" aria-pressed={selected} onClick={() => toggleItem(id)} className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left text-sm leading-5 transition ${selected ? "bg-[#F6EBE1] font-bold text-[#0B203F]" : "bg-[#FFF9F3] text-[#515151] hover:bg-[#F9EFE6]"}`}>
                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${selected ? "border-[#0B203F] bg-[#0B203F] text-white" : "border-[#E3C7AE] bg-white"}`}>{selected && <Check size={15} strokeWidth={3} />}</span>
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </WellbeingShell>
  );
}
