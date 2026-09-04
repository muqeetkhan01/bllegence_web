"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import WellbeingShell from "@/components/WellbeingShell";
import { growthScores, readEntries, recentEntries, todayEntry } from "@/lib/wellbeing";

const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

export default function WellbeingInsightsPage() {
  const [entries, setEntries] = useState([]);
  const [month, setMonth] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [schoolViewOpen, setSchoolViewOpen] = useState(false);

  useEffect(() => {
    const refresh = () => {
      const loaded = readEntries();
      setEntries(loaded);
      const today = todayEntry(loaded);
      const initial = today
        ? new Date(today.date)
        : new Date(loaded.at(-1)?.date ?? Date.now());
      setMonth(new Date(initial.getFullYear(), initial.getMonth(), 1));
      setSelectedDate(initial);
    };
    refresh();
  }, []);

  const selected = entries.find((entry) => sameDay(new Date(entry.date), selectedDate));
  const today = todayEntry(entries);
  const week = recentEntries(entries);
  const scores = growthScores(entries);
  const overall = Math.round(Object.values(scores).reduce((sum, value) => sum + value, 0) / Object.values(scores).length);
  const confidentDays = week.filter((entry) => entry.confidence >= 7).length;
  const examStress = week.some((entry) => entry.reason === "Exams" && entry.mood.label === "Stressed");
  const averageEnergy = week.length
    ? week.reduce((sum, entry) => sum + Number(entry.energy), 0) / week.length
    : 0;

  return (
    <WellbeingShell title="Wellbeing Insights" subtitle="Your patterns, progress, and private reflections">
      <section className="wellbeing-enter rounded-[28px] border border-[#B58C56]/35 bg-gradient-to-br from-[#07162C] to-[#0B203F] p-6 text-white shadow-[0_18px_42px_rgba(11,32,63,0.2)] sm:p-8">
        <div className="flex items-center gap-6">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#B58C56]">YOUR WEEK AT A GLANCE</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              {today ? `Today feels ${today.mood.label.toLowerCase()}` : `${Math.max(week.length, 1)} day reflection streak`}
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/90 sm:text-base">Small check-ins reveal useful patterns over time.</p>
          </div>
          <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-5xl sm:flex">
            {today?.mood.emoji ?? "🌱"}
          </div>
        </div>
      </section>

      <div className="mt-6 grid items-start gap-6 2xl:grid-cols-[minmax(0,1.2fr)_minmax(390px,0.8fr)]">
        <div className="space-y-6">
          <Panel>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-[#0B203F]">Mood Calendar</h2>
                <p className="mt-1 text-xs text-[#969AA8]">Your month, one feeling at a time</p>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <MonthButton label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={18} /></MonthButton>
                <span className="min-w-24 text-center text-sm font-extrabold text-[#0B203F]">
                  {month.toLocaleDateString("en", { month: "short", year: "numeric" })}
                </span>
                <MonthButton label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={18} /></MonthButton>
              </div>
            </div>
            <MoodCalendar month={month} entries={entries} selectedDate={selectedDate} onSelect={setSelectedDate} />
            {selected && (
              <div className="wellbeing-step mt-4 flex items-center gap-3 rounded-2xl p-4" style={{ backgroundColor: `${selected.mood.color}16` }}>
                <span className="text-3xl">{selected.mood.emoji}</span>
                <div>
                  <p className="text-sm font-extrabold text-[#0B203F]">{selected.mood.label} · {selected.reason}</p>
                  <p className="mt-1 text-xs text-[#969AA8]">Energy {selected.energy}/10 · Confidence {selected.confidence}/10</p>
                </div>
              </div>
            )}
          </Panel>

          <Panel>
            <h2 className="text-xl font-extrabold text-[#0B203F]">CharacterED Growth Score</h2>
            <p className="mt-1 text-xs text-[#969AA8]">Growth is bigger than a single mood</p>
            <div className="mt-6 grid gap-7 lg:grid-cols-[150px_minmax(0,1fr)] lg:items-center">
              <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-[10px] border-[#F1DFD0] bg-[#FFF9F3] text-center">
                <div><strong className="block text-3xl font-extrabold text-[#0B203F]">{overall}</strong><span className="text-[10px] font-bold text-[#969AA8]">OVERALL</span></div>
              </div>
              <div className="grid gap-x-6 sm:grid-cols-2">
                {Object.entries(scores).map(([label, value]) => <GrowthBar key={label} label={label} value={value} />)}
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-6 2xl:sticky 2xl:top-8">
          <Panel>
            <h2 className="text-xl font-extrabold text-[#0B203F]">Weekly Insights</h2>
            <p className="mt-1 text-xs text-[#969AA8]">Patterns worth noticing, never judgments</p>
            <div className="mt-6 space-y-5">
              <Insight icon={<Sparkles size={20} />} text={`You felt confident on ${confidentDays} out of ${week.length || 7} days.`} />
              <Insight icon={<GraduationCap size={20} />} text={examStress ? "Your stress was highest around exams. Smaller study blocks may help." : "School-related stress stayed manageable in your recent check-ins."} />
              <Insight icon={<BatteryCharging size={20} />} text={averageEnergy >= 7 ? `Your energy averaged ${averageEnergy.toFixed(1)}/10 this week.` : "Energy was lower this week. Notice how sleep and screen breaks affect it."} />
            </div>
          </Panel>

          <section className="rounded-[26px] bg-[#07162C] p-6 text-white shadow-sm">
            <div className="flex items-center gap-2 font-extrabold"><LockKeyhole size={21} />Your reflections stay private</div>
            <p className="mt-3 text-sm leading-6 text-[#FFE9D5]">Teachers cannot read your journal entries or detailed mood history. Schools only see anonymous group trends, never your words.</p>
            <button type="button" onClick={() => setSchoolViewOpen(true)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold transition hover:bg-white/25"><ShieldCheck size={17} />See what a school can view</button>
          </section>
        </div>
      </div>

      {schoolViewOpen && <SchoolView onClose={() => setSchoolViewOpen(false)} />}
    </WellbeingShell>
  );
}

function Panel({ children }) {
  return <section className="rounded-[26px] bg-white p-5 shadow-sm sm:p-7">{children}</section>;
}

function MonthButton({ label, onClick, children }) {
  return <button type="button" aria-label={label} onClick={onClick} className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8EFE8] text-[#0B203F] transition hover:bg-[#F1DFD0]">{children}</button>;
}

function MoodCalendar({ month, entries, selectedDate, onSelect }) {
  const cells = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(first.getDay()).fill(null), ...Array.from({ length: count }, (_, index) => new Date(month.getFullYear(), month.getMonth(), index + 1))];
  }, [month]);

  return (
    <div className="mt-6">
      <div className="grid grid-cols-7">{dayNames.map((day, index) => <span key={`${day}-${index}`} className="py-2 text-center text-[11px] font-extrabold text-[#969AA8]">{day}</span>)}</div>
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {cells.map((date, index) => {
          if (!date) return <span key={`empty-${index}`} />;
          const entry = entries.find((item) => sameDay(new Date(item.date), date));
          const active = sameDay(date, selectedDate);
          return (
            <button key={date.toISOString()} type="button" onClick={() => onSelect(date)} className={`flex aspect-square min-h-10 flex-col items-center justify-center rounded-xl border text-center transition hover:bg-[#FFF9F3] ${active ? "border-[#0B203F] bg-[#F6EBE1]" : "border-transparent"}`}>
              <span className="text-[10px] font-semibold text-[#969AA8]">{date.getDate()}</span>
              <span className="mt-0.5 text-base sm:text-xl">{entry?.mood.emoji ?? "·"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Insight({ icon, text }) {
  return <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F6EBE1] text-[#0B203F]">{icon}</span><p className="pt-1 text-sm leading-6 text-[#515151]">{text}</p></div>;
}

function GrowthBar({ label, value }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between gap-3 text-xs font-bold text-[#515151]"><span>{label}</span><span className="text-[#0B203F]">{value}</span></div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ECE5DE]"><div className="h-full rounded-full bg-[#0B203F] transition-all duration-700" style={{ width: `${value}%` }} /></div>
    </div>
  );
}

function SchoolView({ onClose }) {
  const metrics = [["70%", "of Grade 10 students checked in this week"], ["+12%", "group stress increased before exam week"], ["+9%", "group confidence after communication modules"]];
  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-6" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Anonymous school view" onMouseDown={(event) => event.stopPropagation()} className="wellbeing-pop w-full max-w-xl rounded-t-[30px] bg-[#F8EFE8] p-6 shadow-2xl sm:rounded-[30px] sm:p-8">
        <div className="flex items-start justify-between gap-4"><div><h2 className="text-2xl font-extrabold text-[#0B203F]">Anonymous school view</h2><p className="mt-2 text-sm leading-6 text-[#969AA8]">Only aggregated trends appear once enough students participate.</p></div><button type="button" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-[#0B203F]">×</button></div>
        <div className="mt-6 space-y-3">{metrics.map(([value, label]) => <div key={label} className="flex items-center gap-4 rounded-2xl bg-white p-4"><strong className="w-16 text-xl font-extrabold text-[#0B203F]">{value}</strong><span className="flex-1 text-sm leading-5 text-[#515151]">{label}</span><GraduationCap className="text-[#A5A0AA]" size={21} /></div>)}</div>
      </div>
    </div>
  );
}

function sameDay(first, second) {
  return first.getFullYear() === second.getFullYear() && first.getMonth() === second.getMonth() && first.getDate() === second.getDate();
}
