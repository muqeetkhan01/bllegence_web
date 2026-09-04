// src/app/home/page.jsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Profilebutton from "@/components/Profilebutton";
import NotificationDropdown from "@/components/Notifications";
import { ChildSelector, LearningStatus } from "@/components/LearningDataControls";
import { useLearningData } from "@/lib/useLearningData";

const events = [
  {
    title: "School Event Name",
    date: "Jun 14 · 3:00 PM",
    image: "/event.png",
  },
  {
    title: "School Event Name",
    date: "Jun 14 · 3:00 PM",
    image: "/event.png",
  },
];

const activityData = {
  week: {
    label: "This Week",
    maxLabel: "6h",
    midTopLabel: "2h",
    midBottomLabel: "1h",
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
    midTopLabel: "12h",
    midBottomLabel: "6h",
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
    midTopLabel: "60h",
    midBottomLabel: "30h",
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

export default function HomePage() {
  const [activityRange, setActivityRange] = useState("week");
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const learning = useLearningData();

  const currentActivity = activityData[activityRange];
  const activeModule = learning.activeModule;
  const activeProgress = learning.moduleProgress(activeModule);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-base font-medium leading-[22px] text-[#7C6A9A] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>
            <h1 className="text-[22px] font-semibold leading-[30px] text-[#A46532] sm:text-[24px]">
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

        <LearningStatus status={learning.status} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <section className="rounded-[24px] border border-[#B1723D] p-4 sm:p-5 lg:p-6">
            <div className="rounded-[22px] bg-[#B1723D] px-4 py-5 text-white sm:px-5 sm:py-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#F8F0E7] sm:h-[54px] sm:w-[54px]">
                    <div className="relative h-6 w-6 sm:h-7 sm:w-7">
                      <Image
                        src="/icons/carbon_touch-interaction.png"
                        alt="Activity"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span className="text-[17px] font-medium sm:text-[18px]">
                    Last Activity
                  </span>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[18px] font-semibold leading-none">Today</p>
                  <p className="mt-2 text-[15px] sm:text-[16px]">03:00 pm</p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[24px] bg-white/92 px-4 py-5 shadow-sm sm:px-5 sm:py-6 lg:px-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="inline-flex rounded-full bg-[#F7F0E7] px-4 py-2 text-[13px] font-medium text-[#B1723D] sm:text-[14px]">
                    {activeModule
                      ? `Module ${learning.moduleNumber(activeModule, 0)} of ${learning.modules.length} - ${
                          activeProgress >= 100 ? "Completed" : "In Progress"
                        }`
                      : "No module assigned"}
                  </span>

                  <h2 className="mt-5 text-[20px] font-semibold text-[#221C34] sm:text-[21px]">
                    {activeModule?.title || "Assigned modules will appear here"}
                  </h2>

                  <p className="mt-1 text-[15px] text-[#A7A0AB] sm:text-[16px]">
                    {activeModule
                      ? `${activeModule.lessonCount || 0} lessons · ${activeModule.estimatedTime || "Self paced"}`
                      : "Select a linked child or wait for admin assignment."}
                  </p>
                </div>

                <Link
                  href={activeModule ? `/module-details?moduleId=${activeModule.id}` : "/modules"}
                  className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#B1723D] sm:h-[56px] sm:w-[56px]"
                >
                  <div className="relative h-5 w-6 sm:h-5 sm:w-7">
                    <Image
                      src="/icons/arrow-up-right.png"
                      alt="Open"
                      fill
                      className="object-contain  "
                    />
                  </div>
                </Link>
              </div>

              <div className="mt-7">
                <div className="mb-2 flex items-center justify-between text-[14px] text-[#B1723D] sm:text-[15px]">
                  <span>Progress</span>
                  <span className="font-medium">{activeProgress}%</span>
                </div>

                <div className="h-[8px] rounded-full bg-[#F4E8D5]">
                  <div className="h-[8px] rounded-full bg-[#B1723D]" style={{ width: `${activeProgress}%` }} />
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[24px] bg-white p-4 shadow-sm sm:p-6 lg:p-7">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-[20px] font-semibold text-[#19162F] sm:text-2xl">
                Weekly Activity
              </h2>

              <div className="relative flex items-center self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setIsActivityOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-transparent text-sm font-medium leading-none text-[#A76B3C]"
                >
                  <span>{currentActivity.label}</span>

                  <span
                    className={`relative inline-block h-[7px] w-[14px] shrink-0 transition-transform duration-200 ${
                      isActivityOpen ? "rotate-180" : ""
                    }`}
                  >
                    <span className="absolute left-0 top-[2px] h-[2px] w-[9px] rotate-45 rounded-full bg-[#A76B3C]" />
                    <span className="absolute right-0 top-[2px] h-[2px] w-[9px] -rotate-45 rounded-full bg-[#A76B3C]" />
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
                            ? "bg-[#FBF6EE] text-[#A76B3C]"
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

            <div className="overflow-x-auto">
              <div className="flex min-w-[320px] gap-2 sm:gap-4">
                <div className="flex h-[220px] w-7 shrink-0 flex-col justify-between pb-8 text-xs text-[#A7A2AB] sm:w-9 sm:text-sm">
                  <span>{currentActivity.maxLabel}</span>
                  <span>{currentActivity.midTopLabel}</span>
                  <span>{currentActivity.midBottomLabel}</span>
                  <span>0</span>
                </div>

                <div className="grid h-[220px] flex-1 grid-flow-col auto-cols-fr items-end gap-2 sm:gap-3 md:gap-4">
                  {currentActivity.bars.map((bar, index) => (
                    <div
                      key={`${bar.day}-${index}`}
                      className="group flex h-full min-w-0 flex-col justify-end"
                    >
                      <div className="flex h-full min-w-0 flex-col items-center justify-end">
                        <span className="mb-2 translate-y-2 whitespace-nowrap text-[9px] font-semibold text-[#A76B3C] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 sm:text-[11px]">
                          {bar.value}
                        </span>

                        <div
                          className="w-[12px] cursor-pointer rounded-t-md bg-[#A76B3C] transition-all duration-300 group-hover:bg-[#9F6335] sm:w-5 md:w-6 lg:w-7"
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
            </div>
          </section>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <section>
            <h2 className="mb-5 text-[22px] font-semibold text-[#221C34]">
              Learning Journey
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {learning.stats.map((item) => (
                <div
                  key={item.label}
                  className="min-h-[108px] rounded-[20px] border border-[#E6D3C1] px-5 py-4"
                >
                  <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-[9px] bg-white">
                    <div className="relative h-4 w-4">
                      <Image
                        src={item.icon}
                        alt={item.label}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <h3 className="text-[18px] font-semibold text-[#B1723D]">
                    {item.value}
                  </h3>
                  <p className="text-[13px] text-[#3A324C]">{item.label}</p>
                </div>
              ))}
            </div>
          </section>

        <section>
  <h2 className="mb-5 text-[22px] font-semibold text-[#221C34]">
    Events/News
  </h2>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {events.map((event, index) => (
      <article
        key={`${event.title}-${index}`}
        className="overflow-hidden rounded-[22px] bg-white/90 shadow-sm"
      >
        <div className="relative h-[120px] w-full sm:h-[100px] lg:h-[110px]">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="bg-white/92 px-4 py-3">
          <h3 className="text-[15px] font-medium text-[#221C34]">
            {event.title}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-[12px] text-[#A7A0AB]">
            <div className="relative h-4 w-4">
              <Image
                src="/icons/calender.png"
                alt="Calendar"
                fill
                className="object-contain"
              />
            </div>
            <span>{event.date}</span>
          </div>

          <span className="mt-4 inline-flex rounded-full bg-[#F8F0E7] px-3 py-1.5 text-[11px] text-[#B1723D]">
            Next Event
          </span>
        </div>
      </article>
    ))}
  </div>
</section>
        </div>
      </section>
    </main>
  );
}
