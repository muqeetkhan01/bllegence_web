// src/app/home/page.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "../../components/Sidebar";
import Profilebutton from "@/components/Profilebutton";
import StudentWellbeingHub from "@/components/StudentWellbeingHub";
import { LearningStatus } from "@/components/LearningDataControls";
import { useLearningData } from "@/lib/useLearningData";

const achievements = [
  {
    icon: "/icons/heart.png",
    label: "Confidence Builder",
  },
  {
    icon: "/icons/stars.png",
    label: "Communication Star",
  },
  {
    icon: "/icons/firec.png",
    label: "Leadership Explorer",
  },
  {
    icon: "/icons/crown.png",
    label: "Mind Master",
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

const unreadNotifications = [
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
];

const readNotifications = [
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
];

const NotificationCard = ({ notification, type }) => {
  return (
    <div className="relative min-h-[88px] rounded-[10px] bg-[#FFF6EF] px-[22px] py-[20px] shadow-[0_6px_18px_rgba(180,116,61,0.04)]">
      <span
        className={`absolute left-0 top-[24px] h-[56px] w-[6px] ${
          type === "unread" ? "bg-[#0B203F]" : "bg-[#CFCFCF]"
        }`}
      />

      <div className="flex items-start justify-between gap-4">
        <h4 className="text-[14px] font-semibold leading-none text-[#0B203F]">
          {notification.title}
        </h4>

        <span className="shrink-0 text-[12px] font-[500] leading-none text-[#0B203F]">
          {notification.time}
        </span>
      </div>

      <p className="mt-[12px] max-w-[330px] text-[13px] font-[400] leading-[17px] text-[#6F6A73]">
        {notification.message}
      </p>
    </div>
  );
};

const NotificationsPanel = () => {
  return (
    <div className="fixed right-4 top-[96px] z-[100] max-h-[calc(100vh-120px)] w-[calc(100vw-32px)] max-w-[496px] overflow-y-auto rounded-[18px] bg-white px-[34px] py-[40px] shadow-[0_18px_50px_rgba(11,32,63,0.12)] sm:right-[72px]">
      <h2 className="text-[28px] font-semibold leading-none text-[#0B203F]">
        Notifications
      </h2>

      <div className="mt-[28px]">
        <div className="mb-[16px] flex items-center gap-[24px]">
          <h3 className="shrink-0 text-[14px] font-semibold leading-none text-[#0B203F]">
            Unread Notification
          </h3>
          <div className="h-px flex-1 bg-[#D9D4CE]" />
        </div>

        <div className="space-y-[12px]">
          {unreadNotifications.map((notification, index) => (
            <NotificationCard
              key={`unread-${index}`}
              notification={notification}
              type="unread"
            />
          ))}
        </div>
      </div>

      <div className="mt-[22px]">
        <div className="mb-[16px] flex items-center gap-[24px]">
          <h3 className="shrink-0 text-[14px] font-semibold leading-none text-[#0B203F]">
            Read Notification
          </h3>
          <div className="h-px flex-1 bg-[#D9D4CE]" />
        </div>

        <div className="space-y-[12px]">
          {readNotifications.map((notification, index) => (
            <NotificationCard
              key={`read-${index}`}
              notification={notification}
              type="read"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const [activityRange, setActivityRange] = useState("week");
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const learning = useLearningData();

  const currentActivity = activityData[activityRange];
  const activeModule = learning.activeModule;
  const activeProgress = learning.moduleProgress(activeModule);
  const journeyModules = learning.modules.slice(0, 3);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
           <div>
            <p className="text-base font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>

            <h1 className="text-xl font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
              {learning.gradeLabel || "Student"}
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setIsNotificationsOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm"
            >
              <img
                src="/icons/bell.png"
                alt="Notifications"
                className="h-5 w-5 object-contain"
              />
            </button>
             <Profilebutton />
          </div>
        </header>

        {isNotificationsOpen && <NotificationsPanel />}

        <StudentWellbeingHub />
        <LearningStatus status={learning.status} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section className="rounded-2xl border border-[#B58C56]/40 bg-[#0B203F] p-4 text-white shadow-[0_18px_42px_rgba(11,32,63,0.18)] sm:p-6">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="rounded-full bg-[#B58C56]/16 px-4 py-2 text-xs font-[600] text-[#B58C56] sm:text-sm">
                    {activeModule
                      ? `Module ${learning.moduleNumber(activeModule, 0)} of ${learning.modules.length} - ${
                          activeProgress >= 100 ? "Completed" : "In Progress"
                        }`
                      : "No module assigned"}
                  </span>

                  <h2 className="mt-5 text-xl font-[600] text-white sm:text-2xl">
                    {activeModule?.title || "Assigned modules will appear here"}
                  </h2>

                  <p className="mt-1 text-sm font-[400] text-white/70">
                    {activeModule
                      ? `${activeModule.lessonCount || 0} lessons · ${activeModule.estimatedTime || "Self paced"}`
                      : "Ask your admin to assign a module."}
                  </p>
                </div>

                <Link
                  href={activeModule ? `/module-details?moduleId=${activeModule.id}` : "/modules"}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B58C56] sm:h-14 sm:w-14"
                >
                  <img
                    src="/icons/arrow-up-right.png"
                    alt="Open module"
                    className="h-6 w-6 object-contain"
                  />
                </Link>
              </div>

              <div className="mt-6">
                <div className="mb-2 flex justify-between text-sm font-[500] text-[#B58C56]">
                  <span>Progress</span>
                  <span>{activeProgress}%</span>
                </div>

                <div className="h-2 rounded-full bg-white/16">
                  <div className="h-full rounded-full bg-[#B58C56]" style={{ width: `${activeProgress}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {learning.stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#B58C56]/35 bg-white/10 p-5"
                >
                  <div className="mb-4 flex h-8 w-10 items-center justify-center rounded-lg bg-white/10">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-5 w-5 object-contain"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-[#B58C56]">
                    {item.value}
                  </h3>

                  <p className="text-[11px] text-white">{item.label}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#B58C56]/35 bg-[#0B203F] p-4 text-white shadow-sm sm:p-7">
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-xl font-[600] text-white sm:text-2xl">
                Weekly Activity
              </h2>

              <div className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => setIsActivityOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-4 py-2 text-sm font-medium leading-none text-white"
                >
                  <span>{currentActivity.label}</span>

                  <span
                    className={`relative inline-block h-[7px] w-[14px] shrink-0 transition-transform duration-200 ${
                      isActivityOpen ? "rotate-180" : ""
                    }`}
                  >
                    <span className="absolute left-0 top-[2px] h-[2px] w-[9px] rotate-45 rounded-full bg-[#B58C56]" />
                    <span className="absolute right-0 top-[2px] h-[2px] w-[9px] -rotate-45 rounded-full bg-[#B58C56]" />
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
              <div className="flex w-7 shrink-0 flex-col justify-between pb-8 text-xs text-white/62 sm:w-9 sm:text-sm">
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
                      <span className="mb-2 translate-y-2 whitespace-nowrap text-[9px] font-semibold text-[#B58C56] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 sm:text-[11px]">
                        {bar.value}
                      </span>

                      <div
                        className="w-[10px] cursor-pointer rounded-t-md bg-[#B58C56] transition-all duration-300 group-hover:bg-[#C9A16C] sm:w-5 md:w-6 lg:w-7"
                        style={{ height: bar.height }}
                      />
                    </div>

                    <p className="mt-4 truncate text-center text-[10px] text-white/62 sm:mt-5 sm:text-sm">
                      {bar.day}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-[600] text-[#0B203F] sm:text-2xl">
                Learning Journey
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {journeyModules.map((module, index) => (
                <Link
                  key={module.id}
                  href={`/module-details?moduleId=${module.id}`}
                  className="min-h-[150px] rounded-2xl border border-[#B58C56]/35 bg-[#0B203F] p-5 text-white shadow-sm"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="rounded-full bg-[#B58C56]/16 px-3 py-2 text-sm text-[#B58C56]">
                      {learning.moduleNumber(module, index)}
                    </span>

                    <img
                      src={module.coverImageUrl || "/icons/book.png"}
                      alt=""
                      className="h-5 w-5 rounded-full object-cover"
                    />
                  </div>

                  <h3 className="text-sm font-bold leading-tight text-white">
                    {module.title}
                  </h3>

                  <p className="mt-3 flex items-center gap-1 text-sm text-white/68">
                    <img
                      src="/icons/stars.png"
                      alt=""
                      className="h-4 w-4 object-contain"
                    />
                    {learning.moduleProgress(module)}%
                  </p>
                </Link>
              ))}
              {!journeyModules.length && learning.status.type !== "loading" ? (
                <div className="rounded-2xl border border-[#B58C56]/35 bg-[#0B203F] p-5 text-sm font-semibold text-white shadow-sm">
                  No assigned modules yet.
                </div>
              ) : null}
            </div>
          </section>

          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-[600] text-[#0B203F] sm:text-2xl">
                Achievements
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

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {achievements.map((item) => (
                <div key={item.label} className="text-center">
                  <div className="flex h-[135px] w-[150px] items-center justify-center rounded-2xl border border-[#B58C56]/35 bg-[#0B203F] shadow-sm">
                    <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-white/10">
                      <img
                        src={item.icon}
                        alt=""
                        className="h-8 w-8 object-contain"
                      />
                    </div>
                  </div>

                  <p className="mt-3 mr-5 text-sm leading-tight text-[#A7A2AB]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#0B203F] sm:text-2xl">
              Events/News
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[1, 2].map((item) => (
                <div key={item} className="overflow-hidden rounded-2xl border border-[#B58C56]/35 bg-[#0B203F] text-white shadow-sm">
                  <img
                    src="/event.png"
                    alt="School event"
                    className="h-34 w-full rounded-xl object-cover"
                  />

                  <div className="p-2">
                    <h3 className="ml-3 text-sm font-[500] text-white">
                      School Event Name
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-xs text-white/68">
                      <img
                        src="/icons/calender.png"
                        alt=""
                        className="h-3.5 w-3.5 object-contain"
                      />
                      Jun 14 · 3:00 PM
                    </p>

                    <span className="mb-4 ml-2 mt-6 inline-block rounded-full bg-[#B58C56]/16 px-4 py-2 text-[11px] text-[#B58C56]">
                      Next Event
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="xl:pt-12">
            <div className="relative rounded-2xl border border-[#B58C56] bg-[#0B203F] p-5 text-white sm:p-7">
              <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-[#B58C56]">
                Daily Inspiration
              </p>

              <h3 className="max-w-[460px] pr-10 text-base font-[600] leading-snug text-white sm:text-lg">
                {`"Confidence is not about being perfect. It's about believing in yourself."`}
              </h3>

              <p className="mt-6 text-sm font-[400] text-white/68">
                — Author Name
              </p>

              <img
                src="/icons/fire-large.png"
                alt=""
                className="absolute right-5 top-6 h-12 w-12 object-contain opacity-20 sm:right-7 sm:top-8 sm:h-16 sm:w-16"
              />
            </div>
          </section>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
