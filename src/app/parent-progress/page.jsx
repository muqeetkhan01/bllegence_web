// src/app/progress/page.jsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import ParentModuleDetails from "@/components/parent-module-details";
import { ChildSelector, LearningStatus } from "@/components/LearningDataControls";
import { useLearningData } from "@/lib/useLearningData";

const masteryStats = [
  { value: "80%", label: "Vocabulary" },
  { value: "90%", label: "Concept\nApplication" },
  { value: "60%", label: "Critical\nThinking" },
];

export default function ProgressPage() {
  const [selectedModule, setSelectedModule] = useState(null);
  const learning = useLearningData();
  const activeModule = learning.activeModule;
  const activeProgress = learning.moduleProgress(activeModule);
  const moduleCards = learning.modules.length
    ? learning.modules
    : [];

  if (selectedModule) {
    return (
      <ParentModuleDetails
        module={selectedModule}
        learning={learning}
        onBack={() => setSelectedModule(null)}
      />
    );
  }

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#7C6A9A] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>
            <h1 className="text-[22px] font-[600] leading-[30px] text-[#A46532] sm:text-[24px]">
              {learning.displayName}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#7C6A9A]">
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

        <div className="mb-6 flex min-h-[56px] items-center rounded-[24px] border border-[#DCCFC3] px-5 sm:px-[28px]">
          <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
            Progress
          </h2>
        </div>

        <LearningStatus status={learning.status} />

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,0.96fr)_minmax(520px,1.04fr)]">
          <section className="rounded-[24px] bg-white/70 p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] sm:p-6">
            <h3 className="text-[28px] font-[600] leading-[34px] text-[#19162F]">
              {activeModule?.title || "Assigned modules will appear here"}
            </h3>

            <p className="mt-2 text-[16px] font-[400] leading-[22px] text-[#A6A0AC]">
              {activeModule
                ? `Module ${learning.moduleNumber(activeModule, 0)} from ${learning.modules.length}`
                : "No assigned module"}
            </p>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[15px] font-[400] text-[#A76B3C]">
                  Progress
                </span>
                <span className="text-[15px] font-[500] text-[#A76B3C]">
                  {activeProgress}%
                </span>
              </div>

              <div className="h-[10px] rounded-full bg-[#F2E7CF]">
                <div className="h-[10px] rounded-full bg-[#A76B3C]" style={{ width: `${activeProgress}%` }} />
              </div>
            </div>

            <div className="mt-10">
              <h4 className="text-[22px] font-[600] leading-[28px] text-[#19162F]">
                Quiz Performance
              </h4>

              <div className="mt-5 flex flex-col gap-4 rounded-[20px] bg-[#FBF3EC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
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
                    <p className="text-[20px] font-[500] leading-none text-[#19162F]">
                      {activeModule ? `Module ${learning.moduleNumber(activeModule, 0)}` : "No module"}
                    </p>
                    <p className="mt-2 text-[14px] font-[400] leading-none text-[#A6A0AC]">
                      {activeModule?.title || "No quiz recorded yet"}
                    </p>
                  </div>
                </div>

                <div className="text-[24px] font-[600] text-[#A76B3C] sm:text-[28px]">
                  {Number(activeModule?.scorePercent ?? activeModule?.averageScore ?? activeProgress) || 0}%
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h4 className="text-[22px] font-[600] leading-[28px] text-[#19162F]">
                Skills Mastery
              </h4>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {masteryStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[18px] border border-[#D8C8BB] bg-transparent px-4 py-5"
                  >
                    <p className="text-[28px] font-[600] leading-none text-[#A76B3C]">
                      {item.value}
                    </p>
                    <p className="mt-4 whitespace-pre-line text-[14px] font-[400] leading-[18px] text-[#3E3548]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-5 text-[24px] font-[600] leading-[30px] text-[#A76B3C]">
              Assigned Modules
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {moduleCards.map((module, index) => (
                <button
                  key={module.id}
                  type="button"
                  onClick={() => setSelectedModule(module)}
                  className="min-h-[215px] rounded-[24px] bg-white/70 p-6 text-left shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)]"
                >
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#E5D7CC] bg-[#F7F0E9] text-[20px] font-[500] text-[#A76B3C]">
                      {learning.moduleNumber(module, index)}
                    </div>

                    <div className="relative h-7 w-7 opacity-70">
                      <Image
                        src="/icons/book.png"
                        alt="Module"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <h4 className="whitespace-pre-line text-[22px] font-[600] leading-[28px] text-[#19162F]">
                    {module.title}
                  </h4>

                  <div className="mt-4 flex items-center gap-2">
                    <div className="relative h-4 w-4">
                      <Image
                        src="/icons/stars.png"
                        alt="Star"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-[16px] font-[400] text-[#9E99A5]">
                      {learning.moduleProgress(module)}%
                    </span>
                  </div>
                </button>
              ))}
              {!moduleCards.length && learning.status.type !== "loading" ? (
                <div className="rounded-[24px] bg-white/70 p-6 text-sm font-semibold text-[#7C6A9A] shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  No assigned modules found for this child.
                </div>
              ) : null}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
