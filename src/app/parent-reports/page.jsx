// src/app/report/page.jsx
"use client";

import React from "react";
import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import { ChildSelector, LearningStatus } from "@/components/LearningDataControls";
import { useLearningData } from "@/lib/useLearningData";

const improvedAreas = [
  { id: 1, value: "80%", label: "Vocabulary" },
  { id: 2, value: "90%", label: "Concept\nApplication" },
  { id: 3, value: "60%", label: "Critical\nThinking" },
];

const achievements = [
  { id: 1, icon: "/icons/heart.png", label: "Confidence\nBuilder" },
  { id: 2, icon: "/icons/stars.png", label: "Communication\nStar" },
  { id: 3, icon: "/icons/firec.png", label: "Leadership\nExplorer" },
  { id: 4, icon: "/icons/crown.png", label: "Mind\nMaster" },
  { id: 5, icon: "/icons/heart.png", label: "Confidence\nBuilder" },
  { id: 6, icon: "/icons/stars.png", label: "Communication\nStar" },
  { id: 7, icon: "/icons/firec.png", label: "Leadership\nExplorer" },
  { id: 8, icon: "/icons/crown.png", label: "Mind\nMaster" },
];

const timelineItems = [
  {
    id: 1,
    icon: "/icons/quiz.png",
    title: "Quiz Completed",
    subtitle: "Module 3 quiz - 2 Jun 2026",
  },
  {
    id: 2,
    icon: "/icons/hand.png",
    title: "Greeting & Introduction Lesson Completed",
    subtitle: "Module 3 lesson 10 - 1 Jun 2026",
  },
  {
    id: 3,
    icon: "/icons/stars.png",
    title: "Communication Star Badge Earned",
    subtitle: "29 May 2026",
  },
  {
    id: 4,
    icon: "/icons/quiz.png",
    title: "Quiz Completed",
    subtitle: "Module 3 quiz - 2 May 2026",
  },
  {
    id: 5,
    icon: "/icons/hand.png",
    title: "Greeting & Introduction Lesson Completed",
    subtitle: "Module 3 lesson 10 - 1 May 2026",
  },
];

export default function ReportPage() {
  const learning = useLearningData();
  const passedQuizzes = learning.modules.slice(0, 3).map((module, index) => ({
    id: module.id,
    module: `Module ${learning.moduleNumber(module, index)}`,
    subtitle: module.title,
    score: `${Number(module.scorePercent ?? module.averageScore ?? module.score ?? learning.moduleProgress(module)) || 0}%`,
  }));

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>
            <h1 className="text-[22px] font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
              {learning.displayName}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#0B203F]">
              {learning.gradeLabel || "Student"}
            </p>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <ChildSelector
              childrenProfiles={learning.children}
              selectedChildId={learning.selectedChildId}
              onChange={learning.setSelectedChild}
            />
            <NotificationDropdown />
            <Profilebutton />
          </div>
        </header>

        <div className="mb-6 flex min-h-[56px] flex-col gap-3 rounded-[24px] border border-[#DCCFC3] px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-[28px] sm:py-0">
          <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
            Report
          </h2>

          <button
            type="button"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#D9C9BD] bg-[#FBF5EF] px-4 py-2 text-[14px] font-[500] text-[#0B203F] sm:self-auto"
          >
            This Week
            <span className="text-[12px]">⌄</span>
          </button>
        </div>

        <LearningStatus status={learning.status} />

        <section>
          <h3 className="mb-4 text-[24px] font-semibold leading-[30px] text-[#0B203F]">
            Passed Quiz
          </h3>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            {passedQuizzes.map((quiz) => (
              <article
                key={quiz.id}
                className="flex items-center justify-between gap-4 rounded-[22px] bg-white/85 px-5 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF3EC]">
                    <div className="relative h-5 w-5">
                      <Image
                        src="/icons/quiz.png"
                        alt="Quiz"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-[18px] font-[500] leading-none text-[#0B203F]">
                      {quiz.module}
                    </p>
                    <p className="mt-2 text-[14px] leading-none text-[#A6A0AC]">
                      {quiz.subtitle}
                    </p>
                  </div>
                </div>

                <div className="text-[22px] font-[600] text-[#0B203F]">
                  {quiz.score}
                </div>
              </article>
            ))}
            {!passedQuizzes.length && learning.status.type !== "loading" ? (
              <div className="rounded-[22px] bg-white/85 px-5 py-5 text-sm font-semibold text-[#0B203F] shadow-[0_2px_10px_rgba(0,0,0,0.02)] xl:col-span-3">
                No quiz results have been recorded for this child yet.
              </div>
            ) : null}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="mb-4 text-[24px] font-semibold leading-[30px] text-[#0B203F]">
            Areas Improved
          </h3>

          <div className="grid max-w-[760px] grid-cols-1 gap-4 sm:grid-cols-3">
            {improvedAreas.map((item) => (
              <article
                key={item.id}
                className="rounded-[22px] border border-[#D8C8BB] px-5 py-6"
              >
                <h4 className="text-[28px] font-[600] leading-none text-[#0B203F]">
                  {item.value}
                </h4>
                <p className="mt-4 whitespace-pre-line text-[14px] leading-[18px] text-[#0B203F] sm:text-[16px]">
                  {item.label}
                </p>
              </article>
            ))}
          </div>
        </section>

     <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2 xl:items-end">
  <div>
    <h3 className="mb-4 text-[24px] font-semibold leading-[30px] text-[#0B203F]">
      Areas Needing Attention
    </h3>

    <div className="flex min-h-[56px] items-center justify-between rounded-[20px] bg-[#0B203F] px-6 text-white">
      <span className="text-[18px] font-[500]">Critical Thinking</span>
      <span className="text-[20px] font-[600]">60%</span>
    </div>
  </div>

  <div>
    <h3 className="mb-4 text-[24px] font-semibold leading-[30px] text-[#0B203F]">
      Coach Activity
    </h3>

    <div className="flex min-h-[56px] items-center rounded-[20px] border border-[#D8C8BB] px-6 text-[18px] font-[500] text-[#0B203F]">
      12 Smart Coach Conversations
    </div>
  </div>
</section>

        <section className="mt-6">
          <h3 className="mb-4 text-[24px] font-semibold leading-[30px] text-[#0B203F]">
            Achievements This Week
          </h3>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
            {achievements.map((item) => (
              <article key={item.id} className="text-center">
                <div className="rounded-[22px] bg-white/85 p-8 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <div className="mx-auto flex h-[66px] w-[66px] items-center justify-center rounded-[18px] bg-[#FBF3EC]">
                    <div className="relative h-8 w-8">
                      <Image
                        src={item.icon}
                        alt={item.label}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>

                <p className="mt-3 whitespace-pre-line text-[13px] leading-[16px] text-[#9E99A5] sm:text-[14px]">
                  {item.label}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="mb-4 text-[24px] font-semibold leading-[30px] text-[#0B203F]">
            Learning Timeline
          </h3>

          <div className="rounded-[24px] bg-white/85 px-5 py-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] sm:px-7">
            <div className="relative">
              <div className="absolute left-[15px] top-2 h-[calc(100%-18px)] w-px bg-[#E8D8CB]" />

              <div className="space-y-6">
                {timelineItems.map((item) => (
                  <article key={item.id} className="relative flex gap-4">
                    <div className="relative z-10 flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#FBF3EC]">
                      <div className="relative h-4 w-4">
                        <Image
                          src={item.icon}
                          alt={item.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>

                    <div className="pt-[1px]">
                      <h4 className="text-[16px] font-[500] leading-[20px] text-[#0B203F]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[14px] text-[#9E99A5]">
                        {item.subtitle}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
