// src/app/progress/page.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import { LearningStatus } from "@/components/LearningDataControls";
import { useLearningData } from "@/lib/useLearningData";

const skills = [
  { value: "80%", label: "Vocabulary" },
  { value: "90%", label: "Concept\nApplication" },
  { value: "60%", label: "Critical\nThinking" },
  { value: "80%", label: "Vocabulary" },
  { value: "90%", label: "Concept\nApplication" },
  { value: "60%", label: "Critical\nThinking" },
];

const achievements = [
  { icon: "/icons/heart.png", label: "Confidence\nBuilder" },
  { icon: "/icons/stars.png", label: "Communication\nStar" },
  { icon: "/icons/firec.png", label: "Leadership\nExplorer" },
  { icon: "/icons/crown.png", label: "Mind\nMaster" },
  { icon: "/icons/heart.png", label: "Confidence\nBuilder" },
  { icon: "/icons/stars.png", label: "Communication\nStar" },
  { icon: "/icons/firec.png", label: "Leadership\nExplorer" },
  { icon: "/icons/crown.png", label: "Mind\nMaster" },
];

const timeline = [
  {
    icon: "/icons/quiz.png",
    title: "Quiz Completed",
    subtitle: "Module 3 quiz - 2 Jun 2026",
  },
  {
    icon: "/icons/hand.png",
    title: "Greeting & Introduction Lesson Completed",
    subtitle: "Module 3 lesson 10 - 1 Jun 2026",
  },
  {
    icon: "/icons/stars.png",
    title: "Communication Star Badge Earned",
    subtitle: "29 May 2026",
  },
  {
    icon: "/icons/quiz.png",
    title: "Quiz Completed",
    subtitle: "Module 3 quiz - 2 May 2026",
  },
  {
    icon: "/icons/hand.png",
    title: "Greeting & Introduction Lesson Completed",
    subtitle: "Module 3 lesson 10 - 1 May 2026",
  },
];

const activityData = {
  week: {
    label: "This Week",
    maxLabel: "6h",
    bars: [
      { day: "M", height: "42%", value: "2.5h" },
      { day: "T", height: "58%", value: "3.5h" },
      { day: "W", height: "28%", value: "1.7h" },
      { day: "T", height: "55%", value: "3.3h" },
      { day: "F", height: "34%", value: "2h" },
      { day: "S", height: "58%", value: "3.5h" },
      { day: "S", height: "57%", value: "3.4h" },
    ],
  },
  month: {
    label: "This Month",
    maxLabel: "24h",
    bars: [
      { day: "W1", height: "45%", value: "10h" },
      { day: "W2", height: "70%", value: "16h" },
      { day: "W3", height: "52%", value: "12h" },
      { day: "W4", height: "78%", value: "18h" },
    ],
  },
  year: {
    label: "This Year",
    maxLabel: "120h",
    bars: [
      { day: "J", height: "35%", value: "42h" },
      { day: "F", height: "42%", value: "50h" },
      { day: "M", height: "52%", value: "62h" },
      { day: "A", height: "38%", value: "45h" },
      { day: "M", height: "70%", value: "84h" },
      { day: "J", height: "62%", value: "74h" },
      { day: "J", height: "45%", value: "54h" },
      { day: "A", height: "66%", value: "79h" },
      { day: "S", height: "58%", value: "69h" },
      { day: "O", height: "72%", value: "86h" },
      { day: "N", height: "48%", value: "58h" },
      { day: "D", height: "60%", value: "72h" },
    ],
  },
};

const activityRanges = [
  { key: "week", label: "This Week" },
  { key: "month", label: "This Month" },
  { key: "year", label: "This Year" },
];

const StatCard = ({ icon, value, label }) => {
  return (
    <div className="rounded-2xl border border-[#E2C8B3] bg-white p-5">
      <div className="mb-4 flex h-8 w-10 items-center justify-center rounded-lg bg-[#FEF4DE]">
        <img src={icon} alt="" className="h-5 w-5 object-contain" />
      </div>

      <h3 className="text-xl font-semibold text-[#0B203F]">{value}</h3>

      <p className="text-[11px] text-[#0B203F]">{label}</p>
    </div>
  );
};

const ProgressPage = () => {
  const [activityRange, setActivityRange] = useState("week");
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const learning = useLearningData();

  const currentActivity = activityData[activityRange];
  const activeModule = learning.activeModule;
  const activeProgress = learning.moduleProgress(activeModule);
  const quizItems = learning.modules.slice(0, 3).map((module, index) => ({
    module: `Module ${learning.moduleNumber(module, index)}`,
    topic: module.title,
    score: `${Number(module.scorePercent ?? module.averageScore ?? module.score ?? learning.moduleProgress(module)) || 0}%`,
  }));
  const completedModules = learning.modules.filter((module) => learning.moduleProgress(module) >= 100).length;
  const totalLessons = learning.modules.reduce((sum, module) => sum + Number(module.lessonCount || module.lessons?.length || 0), 0);
  const videoStats = [
    { value: `${completedModules}/${learning.modules.length}`, label: "Modules Completed", active: true },
    { value: `${activeProgress}%`, label: "Current Completion" },
    { value: `${totalLessons}`, label: "Assigned Lessons" },
    { value: `${learning.modules.length}`, label: "Assigned Modules", active: true },
  ];

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-base font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>

            <h1 className="text-xl font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
              {learning.gradeLabel || "Student"}
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <NotificationDropdown />
            <Profilebutton />
          </div>
        </header>

        <div className="mb-[28px] flex min-h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
          <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
            Progress
          </h2>
        </div>

        <LearningStatus status={learning.status} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section className="rounded-2xl border border-[#0B203F] bg-white p-4 sm:p-6">
            <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="rounded-full bg-[#FBF6EE] px-4 py-2 text-xs font-[400] text-[#0B203F] sm:text-sm">
                    {activeModule
                      ? `Module ${learning.moduleNumber(activeModule, 0)} of ${learning.modules.length} - ${
                          activeProgress >= 100 ? "Completed" : "In Progress"
                        }`
                      : "No module assigned"}
                  </span>

                  <h2 className="mt-5 text-xl font-[600] text-[#0B203F] sm:text-2xl">
                    {activeModule?.title || "Assigned modules will appear here"}
                  </h2>

                  <p className="mt-1 text-sm font-[400] text-[#A5A0AA]">
                    {activeModule
                      ? `${activeModule.lessonCount || 0} lessons · ${activeModule.estimatedTime || "Self paced"}`
                      : "Ask your admin to assign a module."}
                  </p>
                </div>

                <Link
                  href={activeModule ? `/module-details?moduleId=${activeModule.id}` : "/modules"}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#0B203F] sm:h-14 sm:w-14"
                >
                  <img
                    src="/icons/arrow-up-right.png"
                    alt="Open module"
                    className="h-6 w-6 object-contain"
                  />
                </Link>
              </div>

              <div className="mt-6">
                <div className="mb-2 flex justify-between text-sm font-[400] text-[#0B203F]">
                  <span>Progress</span>
                  <span>{activeProgress}%</span>
                </div>

                <div className="h-2 rounded-full bg-[#FFF0D9]">
                  <div className="h-full rounded-full bg-[#0B203F]" style={{ width: `${activeProgress}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {learning.stats.map((item) => (
                <StatCard key={item.label} icon={item.icon} value={item.value} label={item.label} />
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-7">
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-[600] text-[#0B203F] sm:text-2xl">
                Weekly Activity
              </h2>

              <div className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => setIsActivityOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-transparent text-sm font-medium leading-none text-[#0B203F]"
                >
                  <span>{currentActivity.label}</span>

                  <span
                    className={`relative inline-block h-[7px] w-[14px] shrink-0 transition-transform duration-200 ${
                      isActivityOpen ? "rotate-180" : ""
                    }`}
                  >
                    <span className="absolute left-0 top-[2px] h-[2px] w-[9px] rotate-45 rounded-full bg-[#0B203F]" />
                    <span className="absolute right-0 top-[2px] h-[2px] w-[9px] -rotate-45 rounded-full bg-[#0B203F]" />
                  </span>
                </button>

                {isActivityOpen && (
                  <div className="absolute right-0 top-7 z-30 w-36 rounded-xl bg-white p-2 shadow-xl">
                    {activityRanges.map((range) => (
                      <button
                        key={range.key}
                        type="button"
                        onClick={() => {
                          setActivityRange(range.key);
                          setIsActivityOpen(false);
                        }}
                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                          activityRange === range.key
                            ? "bg-[#FBF6EE] text-[#0B203F]"
                            : "text-[#555555] hover:bg-[#FBF6EE]"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex h-[220px] w-full gap-2 sm:gap-4">
              <div className="flex w-7 shrink-0 flex-col justify-between pb-8 text-xs text-[#A7A2AB] sm:w-9 sm:text-sm">
                <span>{currentActivity.maxLabel}</span>
                <span>2h</span>
                <span>1h</span>
                <span>0</span>
              </div>

              <div className="grid h-full flex-1 grid-flow-col auto-cols-fr items-end gap-1 sm:gap-3 md:gap-4">
                {currentActivity.bars.map((bar, index) => (
                  <div
                    key={`${bar.day}-${index}`}
                    className="group flex h-full min-w-0 flex-col justify-end"
                  >
                    <div className="flex h-full min-w-0 flex-col items-center justify-end">
                      <span className="mb-2 translate-y-2 whitespace-nowrap text-[9px] font-semibold text-[#0B203F] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 sm:text-[11px]">
                        {bar.value}
                      </span>

                      <div
                        className="w-[10px] cursor-pointer rounded-t-md bg-[#0B203F] transition-all duration-300 group-hover:bg-[#07162C] sm:w-5 md:w-6 lg:w-7"
                        style={{ height: bar.height }}
                      />
                    </div>

                    <p className="mt-4 truncate text-center text-[10px] text-[#A7A2AB] sm:mt-5 sm:text-sm">
                      {bar.day}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="mt-[28px]">
          <div className="mb-[18px] flex items-center justify-between">
            <h2 className="text-[24px] font-semibold leading-none text-[#0B203F]">
              Quiz Performance
            </h2>

<button className="flex items-center gap-[5px] text-[13px] font-[500] text-[#0B203F]">
  See All
  <img
    src="/icons/arrow-right.png"
    alt="arrow right"
    className="h-[10px] w-[10px] object-contain"
    style={{
      filter:
        "brightness(0) saturate(100%) invert(44%) sepia(31%) saturate(1031%) hue-rotate(343deg) brightness(91%) contrast(90%)",
    }}
  />
</button>
          </div>

          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
            {quizItems.map((item, index) => (
              <div
                key={index}
                className="flex min-h-[78px] items-center justify-between rounded-[12px] bg-white px-[18px] shadow-sm"
              >
                <div className="flex items-center gap-[12px]">
                  <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#FFF6E9]">
                    <img
                      src="/icons/quiz.png"
                      alt=""
                      className="h-[16px] w-[16px] object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-[14px] font-semibold leading-none text-[#0B203F]">
                      {item.module}
                    </h3>
                    <p className="mt-[4px] text-[14px] font-[400] leading-none text-[#A7A2AB]">
                      {item.topic}
                    </p>
                  </div>
                </div>

                <span className="text-[20px] font-semibold leading-none text-[#0B203F]">
                  {item.score}
                </span>
              </div>
            ))}
            {!quizItems.length && learning.status.type !== "loading" ? (
              <div className="rounded-[12px] bg-white px-[18px] py-5 text-sm font-semibold text-[#0B203F] shadow-sm md:col-span-3">
                No quiz or module performance has been recorded yet.
              </div>
            ) : null}
          </div>
        </section>

        <section className="mt-[26px]">
          <h2 className="mb-[18px] text-[24px] font-semibold leading-none text-[#0B203F]">
            Skills Mastery
          </h2>

          <div className="grid grid-cols-2 gap-[12px] sm:grid-cols-3 xl:grid-cols-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex min-h-[120px] flex-col items-center justify-center rounded-[14px] border border-[#E2C8B3] bg-transparent"
              >
                <h3 className="text-[28px] font-semibold leading-none text-[#0B203F]">
                  {skill.value}
                </h3>

                <p className="mt-[10px] whitespace-pre-line text-center text-[14px] font-[500] leading-[12px] text-[#0B203F]">
                  {skill.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-[26px] rounded-[14px] bg-white px-[24px] py-[22px] shadow-sm">
          <h2 className="mb-[18px] flex items-center text-[24px] font-[500] leading-none text-[#0B203F]">
            <span className="mr-[8px] h-[26px] w-[3px] rounded-full bg-[#0B203F]" />
            Video Analytics
          </h2>

          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
            {videoStats.map((item, index) => (
              <div
                key={index}
                className={`flex min-h-[75px] flex-col justify-center rounded-[12px] border border-[#E2D8CF] px-[18px] ${
                  item.active ? "bg-[#FFF6EF]" : "bg-white"
                }`}
              >
                <h3 className="text-[24px] font-semibold leading-none text-[#0B203F]">
                  {item.value}
                </h3>

                <p className="mt-[6px] text-[14px] font-[500] leading-none text-[#0B203F]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-[30px]">
          <h2 className="mb-[18px] text-[24px] font-semibold leading-none text-[#0B203F]">
            Achievements
          </h2>

          <div className="grid grid-cols-2 gap-[14px] sm:grid-cols-4 xl:grid-cols-8">
            {achievements.map((item, index) => (
              <div key={index} className="text-center">
                <div className="flex h-[105px] items-center justify-center rounded-2xl bg-white shadow-sm">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FBF2EA]">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                </div>

                <p className="mt-3 whitespace-pre-line text-sm leading-tight text-[#A7A2AB]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-[30px]">
          <h2 className="mb-[18px] text-[24px] font-semibold leading-none text-[#0B203F]">
            Learning Timeline
          </h2>

          <div className="min-h-[245px] rounded-[14px] bg-white px-[26px] py-[24px] shadow-sm">
            <div className="space-y-[18px]">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start gap-[14px]">
                  <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#FFF6EF]">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-[14px] w-[14px] object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-[14px] font-medium leading-none text-[#0B203F]">
                      {item.title}
                    </h3>

                    <p className="mt-[5px] text-[12px] font-[400] leading-none text-[#A7A2AB]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
};

export default ProgressPage;
