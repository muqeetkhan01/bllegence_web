"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";
import WellbeingShell from "@/components/WellbeingShell";
import {
  feedbackFor,
  moods,
  reasons,
  reflectionPrompts,
  saveCheckIn,
} from "@/lib/wellbeing";

const stepLabels = ["Feeling", "Levels", "Reflection", "Gratitude"];

export default function DailyCheckInPage() {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState(null);
  const [reason, setReason] = useState("");
  const [energy, setEnergy] = useState(6);
  const [confidence, setConfidence] = useState(6);
  const [prompt, setPrompt] = useState(reflectionPrompts[0]);
  const [reflection, setReflection] = useState("");
  const [gratitude, setGratitude] = useState(["", "", ""]);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState("");

  const next = () => {
    if (step === 0 && (!mood || !reason)) {
      setError("Choose a feeling and what is influencing it.");
      return;
    }
    setError("");
    if (step < 3) {
      setStep((value) => value + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const entry = {
      date: new Date().toISOString(),
      mood,
      reason,
      energy,
      confidence,
      reflectionPrompt: prompt,
      reflection: reflection.trim(),
      gratitude: gratitude.map((item) => item.trim()).filter(Boolean),
    };
    saveCheckIn(entry);
    setSaved(entry);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (saved) {
    return (
      <WellbeingShell title="Daily Check-In" subtitle="A private moment for you">
        <div className="wellbeing-pop mx-auto max-w-3xl rounded-[30px] bg-white p-6 text-center shadow-sm sm:p-10">
          <div
            className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 text-6xl"
            style={{
              backgroundColor: `${saved.mood.color}1F`,
              borderColor: `${saved.mood.color}55`,
            }}
          >
            {saved.mood.emoji}
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-[#0B203F]">
            Check-in complete
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#969AA8]">
            You took a moment to notice how you feel. That matters.
          </p>

          <div className="mt-8 rounded-[24px] border border-[#B58C56]/35 bg-gradient-to-br from-[#07162C] to-[#0B203F] p-6 text-left text-white shadow-[0_18px_40px_rgba(11,32,63,0.2)] sm:p-8">
            <div className="flex items-center gap-2 font-extrabold">
              <Sparkles size={20} />
              Your supportive insight
            </div>
            <p className="mt-4 text-[15px] leading-7">{feedbackFor(saved)}</p>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#FFF9F3] p-4 text-left">
            <ShieldCheck className="mt-0.5 shrink-0 text-[#0B203F]" size={22} />
            <p className="text-xs leading-5 text-[#6F6A73]">
              Your detailed check-in and journal answers stay in this browser. Supportive
              suggestions are not medical advice or a diagnosis.
            </p>
          </div>

          <Link
            href="/student-home"
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#0B203F] px-7 text-sm font-bold text-white transition hover:bg-[#07162C]"
          >
            Back to Home
          </Link>
        </div>
      </WellbeingShell>
    );
  }

  return (
    <WellbeingShell title="Daily Check-In" subtitle="A private moment for you">
      <div className="grid gap-6 xl:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="h-fit rounded-[24px] bg-white p-5 shadow-sm xl:sticky xl:top-10">
          <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#0B203F]">
            30 SECOND RESET
          </p>
          <div className="mt-5 grid grid-cols-4 gap-2 xl:grid-cols-1">
            {stepLabels.map((label, index) => (
              <div
                key={label}
                className={`flex items-center gap-3 rounded-2xl p-2.5 text-xs font-bold transition sm:p-3 ${
                  index === step
                    ? "bg-[#F6EBE1] text-[#0B203F]"
                    : index < step
                      ? "text-[#55A37B]"
                      : "text-[#A5A0AA]"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] ${
                    index <= step ? "bg-white shadow-sm" : "bg-[#F7F3EF]"
                  }`}
                >
                  {index < step ? <Check size={14} /> : index + 1}
                </span>
                <span className="hidden xl:inline">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#E8DDD2]">
            <div
              className="h-full rounded-full bg-[#0B203F] transition-all duration-500"
              style={{ width: `${((step + 1) / 4) * 100}%` }}
            />
          </div>
        </aside>

        <section className="overflow-hidden rounded-[28px] bg-white shadow-sm">
          <div key={step} className="wellbeing-step p-5 sm:p-8 lg:p-10">
            {step === 0 && (
              <MoodStep mood={mood} reason={reason} setMood={setMood} setReason={setReason} />
            )}
            {step === 1 && (
              <LevelsStep
                energy={energy}
                confidence={confidence}
                setEnergy={setEnergy}
                setConfidence={setConfidence}
              />
            )}
            {step === 2 && (
              <ReflectionStep
                prompt={prompt}
                reflection={reflection}
                setPrompt={setPrompt}
                setReflection={setReflection}
              />
            )}
            {step === 3 && (
              <GratitudeStep gratitude={gratitude} setGratitude={setGratitude} />
            )}

            {error && (
              <p role="alert" className="mt-5 rounded-xl bg-[#FFF1EA] px-4 py-3 text-sm font-semibold text-[#B5573F]">
                {error}
              </p>
            )}

            <div className="mt-8 flex items-center justify-end gap-3 border-t border-[#EEE7DF] pt-6">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((value) => value - 1)}
                  className="min-h-12 rounded-2xl border border-[#E3C7AE] px-6 text-sm font-bold text-[#0B203F] transition hover:bg-[#FFF9F3]"
                >
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={next}
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[#0B203F] px-6 text-sm font-bold text-white transition hover:bg-[#07162C]"
              >
                {step === 3 ? "Complete Check-In" : "Continue"}
                {step === 3 ? <Sparkles size={17} /> : <ArrowRight size={17} />}
              </button>
            </div>
          </div>
        </section>
      </div>
    </WellbeingShell>
  );
}

function Intro({ eyebrow, title, subtitle }) {
  return (
    <div>
      <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#0B203F]">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-extrabold text-[#0B203F] sm:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[#969AA8]">{subtitle}</p>
    </div>
  );
}

function MoodStep({ mood, reason, setMood, setReason }) {
  return (
    <>
      <Intro
        eyebrow="HOW YOU FEEL"
        title="How are you feeling today?"
        subtitle="There is no wrong answer. Choose what feels closest."
      />
      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
        {moods.map((item) => {
          const selected = mood?.label === item.label;
          return (
            <button
              type="button"
              key={item.label}
              aria-pressed={selected}
              onClick={() => setMood(item)}
              className="rounded-2xl border p-3 text-center transition duration-200 hover:-translate-y-0.5"
              style={{
                borderColor: selected ? item.color : "#EEE7DF",
                backgroundColor: selected ? `${item.color}18` : "#FFFFFF",
              }}
            >
              <span className="block text-3xl">{item.emoji}</span>
              <span className="mt-1 block text-[11px] font-bold text-[#0B203F]">{item.label}</span>
            </button>
          );
        })}
      </div>

      <h3 className="mt-8 text-lg font-extrabold text-[#0B203F]">
        What best describes why you feel this way?
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {reasons.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={reason === item}
            onClick={() => setReason(item)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              reason === item
                ? "border-[#0B203F] bg-[#F3E2D3] text-[#0B203F]"
                : "border-[#E8E1DA] bg-white text-[#515151] hover:border-[#B58C56]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </>
  );
}

function LevelsStep({ energy, confidence, setEnergy, setConfidence }) {
  return (
    <>
      <Intro
        eyebrow="YOUR INNER BATTERY"
        title="Check your levels"
        subtitle="Move each slider to the number that feels right today."
      />
      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        <LevelCard
          emoji="⚡"
          title="How much energy do you have today?"
          low="Running low"
          high="Fully charged"
          value={energy}
          onChange={setEnergy}
        />
        <LevelCard
          emoji="✦"
          title="How confident do you feel today?"
          low="Unsure"
          high="Very confident"
          value={confidence}
          onChange={setConfidence}
        />
      </div>
    </>
  );
}

function LevelCard({ emoji, title, low, high, value, onChange }) {
  return (
    <div className="rounded-[24px] bg-[#FFF9F3] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl shadow-sm">{emoji}</span>
        <h3 className="min-w-0 flex-1 text-base font-extrabold leading-6 text-[#0B203F]">{title}</h3>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B203F] text-lg font-extrabold text-white">{value}</span>
      </div>
      <input
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="wellbeing-range mt-7 w-full"
        aria-label={title}
      />
      <div className="mt-2 flex justify-between text-[11px] text-[#969AA8]"><span>{low}</span><span>{high}</span></div>
    </div>
  );
}

function ReflectionStep({ prompt, reflection, setPrompt, setReflection }) {
  return (
    <>
      <Intro
        eyebrow="OPTIONAL REFLECTION"
        title="A little space to think"
        subtitle="Choose one prompt. A few honest words are enough."
      />
      <div className="mt-6 grid gap-3 lg:grid-cols-2">
        {reflectionPrompts.map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setPrompt(item)}
            className={`flex items-center justify-between rounded-2xl border p-4 text-left text-sm font-bold transition ${
              prompt === item
                ? "border-[#0B203F] bg-[#F6EBE1] text-[#0B203F]"
                : "border-[#EEE7DF] text-[#0B203F] hover:border-[#B58C56]"
            }`}
          >
            {item}
            {prompt === item && <Check className="shrink-0" size={18} />}
          </button>
        ))}
      </div>
      <textarea
        value={reflection}
        onChange={(event) => setReflection(event.target.value)}
        maxLength={280}
        rows={6}
        placeholder="Write whatever comes to mind…"
        className="mt-5 w-full resize-none rounded-[20px] border border-[#EEE7DF] bg-[#FFF9F3] p-5 text-sm leading-6 text-[#0B203F] outline-none transition placeholder:text-[#B0ABB4] focus:border-[#0B203F] focus:ring-4 focus:ring-[#0B203F]/10"
      />
      <p className="mt-1 text-right text-[11px] text-[#A5A0AA]">{reflection.length}/280</p>
    </>
  );
}

function GratitudeStep({ gratitude, setGratitude }) {
  const update = (index, value) => {
    setGratitude((current) => current.map((item, itemIndex) => (itemIndex === index ? value : item)));
  };
  return (
    <>
      <Intro
        eyebrow="FINISH WITH GRATITUDE"
        title="What are you grateful for?"
        subtitle="Add one to three things—big, small, or wonderfully ordinary."
      />
      <div className="mt-7 space-y-3">
        {gratitude.map((item, index) => (
          <label key={index} className="flex items-center gap-3 rounded-2xl border border-[#EEE7DF] bg-[#FFF9F3] p-3 focus-within:border-[#0B203F] focus-within:ring-4 focus-within:ring-[#0B203F]/10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3E2D3] text-sm font-extrabold text-[#0B203F]">{index + 1}</span>
            <input
              value={item}
              onChange={(event) => update(index, event.target.value)}
              placeholder={index === 0 ? "Someone, something, or a moment…" : "Add another (optional)"}
              className="min-w-0 flex-1 bg-transparent px-1 text-sm text-[#0B203F] outline-none placeholder:text-[#B0ABB4]"
            />
          </label>
        ))}
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#FFF8E9] p-4 text-sm leading-6 text-[#515151]">
        <span className="text-2xl">🌱</span>
        Noticing good things helps train your attention without ignoring difficult feelings.
      </div>
    </>
  );
}
