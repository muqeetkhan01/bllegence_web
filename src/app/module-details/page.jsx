// src/app/module-details/page.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import QuizPage from "@/components/QuizPage";
import QuizResult from "@/components/QuizResult";
import Profilebutton from "@/components/Profilebutton";

const stats = [
  {
    icon: "/icons/hand.png",
    value: "20",
    label: "Lessons",
  },
  {
    icon: "/icons/quiz.png",
    value: "01",
    label: "Quiz",
  },
  {
    icon: "/icons/fire.png",
    value: "5.0",
    label: "Hours",
  },
];

const lessons = [
  {
    id: 1,
    title: "Greeting & Introduction",
    duration: "5mins 20sec",
    completed: true,
  },
  {
    id: 2,
    title: "Greeting & Introduction",
    duration: "5mins 20sec",
    completed: false,
  },
  {
    id: 3,
    title: "Greeting & Introduction",
    duration: "5mins 20sec",
    completed: false,
  },
  {
    id: 4,
    title: "Greeting & Introduction",
    duration: "5mins 20sec",
    completed: false,
  },
  {
    id: 5,
    title: "Greeting & Introduction",
    duration: "5mins 20sec",
    completed: false,
  },
];

const descriptionParagraphs = [
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
];

const StatCard = ({ item }) => {
  return (
    <div className="h-[155px] rounded-[18px] border border-[#D9C2AD] bg-transparent px-[20px] py-[20px]">
      <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-white">
        <img
          src={item.icon}
          alt={item.label}
          className="h-[22px] w-[22px] object-contain"
        />
      </div>

      <h3 className="mt-[28px] text-[27px] font-[500] leading-none text-[#A76B3C]">
        {item.value}
      </h3>

      <p className="mt-[8px] text-[14px] font-[400] leading-none text-[#2A2438]">
        {item.label}
      </p>
    </div>
  );
};

const LessonRow = ({ lesson }) => {
  if (lesson.completed) {
    return (
      <div className="flex min-h-[82px] items-center justify-between rounded-[20px] bg-white px-[24px] py-[18px]">
        <div className="flex min-w-0 items-center gap-[16px]">
          <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#FBF5EF]">
            <img
              src="/icons/hand.png"
              alt=""
              className="h-[22px] w-[22px] object-contain"
            />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[18px] font-[500] leading-none text-[#1E1A2D]">
              {lesson.title}
            </h3>

            <p className="mt-[10px] text-[14px] font-[400] leading-none text-[#A7A2AB]">
              {lesson.duration}
            </p>
          </div>
        </div>

        <div className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#34D399]">
          <img
            src="/icons/tick.png"
            alt=""
            className="h-[16px] w-[16px] object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <Link
      href="/lesson-details"
      className="flex min-h-[82px] items-center justify-between rounded-[20px] bg-white px-[24px] py-[18px]"
    >
      <div className="flex min-w-0 items-center gap-[16px]">
        <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#FBF5EF]">
          <img
            src="/icons/hand.png"
            alt=""
            className="h-[22px] w-[22px] object-contain"
          />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-[18px] font-[500] leading-none text-[#1E1A2D]">
            {lesson.title}
          </h3>

          <p className="mt-[10px] text-[14px] font-[400] leading-none text-[#A7A2AB]">
            {lesson.duration}
          </p>
        </div>
      </div>

      <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#B98A60]">
        <img
          src="/icons/arrow-up-right.png"
          alt=""
          className="h-[14px] w-[14px] object-contain"
        />
      </span>
    </Link>
  );
};

const ModulesDetailPage = () => {
  const [activeView, setActiveView] = useState("module");

  return (
    <div
      className="min-h-screen bg-[#F7F0E9]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <div className="min-h-screen lg:ml-[250px]">
        <main className="px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[16px] font-[500] leading-none text-[#7F6AAE] sm:text-[18px]">
                Good Morning Sarah ☀️
              </p>

              <h1 className="mt-[8px] text-[22px] font-[600] leading-none text-[#B27339] sm:text-[24px]">
                Grade 2 Student
              </h1>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <NotificationDropdown />
              <Profilebutton />
            </div>
          </header>

          {activeView === "quiz" ? (
            <div className="mt-5">
              <QuizPage
                onBack={() => setActiveView("module")}
                onComplete={() => setActiveView("quiz-result")}
              />
            </div>
          ) : activeView === "quiz-result" ? (
            <div className="mt-5">
              <QuizResult onBackToModule={() => setActiveView("module")} />
            </div>
          ) : (
            <>
              <div className="mt-5 flex min-h-[62px] items-center justify-between rounded-[28px] border border-[#D6CCC2] px-6 sm:px-8">
                <h2 className="text-[22px] font-[500] leading-none text-[#222222]">
                  Module Details
                </h2>

                <p className="hidden text-[14px] font-[400] leading-none text-[#7F6AAE] lg:block">
                  Complete One module to unlock next
                </p>
              </div>

              <section className="mt-6 flex min-h-[250px] flex-col items-center justify-center rounded-[20px] bg-[#FFFFFF] px-6 py-8">
                <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full bg-[#FBF4ED]">
                  <img
                    src="/icons/book.png"
                    alt="Book"
                    className="h-[42px] w-[42px] object-contain"
                  />
                </div>

                <h2 className="mt-[34px] text-center text-[24px] font-[400] leading-none text-[#1E1A2D] sm:text-[28px]">
                  <span className="font-semibold text-[#B27339]">03.</span>{" "}
                  Introduction to Self-Awareness
                </h2>
              </section>

              <div className="mt-9 grid grid-cols-1 gap-0 xl:grid-cols-2 xl:gap-[42px]">
                <section className="w-full">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {stats.map((item) => (
                      <StatCard key={item.label} item={item} />
                    ))}
                  </div>

                  <div className="mt-9 space-y-6 text-[15px] font-[400] leading-[1.25] text-[#A7A2AB]">
                    {descriptionParagraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </section>

                <section className="w-full">
                  <h2 className="mb-[18px] text-[24px] font-semibold leading-none text-[#241F3D]">
                    All Lessons
                  </h2>

                  <div className="space-y-[14px]">
                    {lessons.map((lesson) => (
                      <LessonRow key={lesson.id} lesson={lesson} />
                    ))}

                    <button
                      type="button"
                      onClick={() => setActiveView("quiz")}
                      className="flex min-h-[84px] w-full items-center justify-between rounded-[20px] border border-[#B98A60] bg-transparent px-[24px] py-[18px]"
                    >
                      <div className="flex items-center gap-[16px]">
                        <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-white">
                          <img
                            src="/icons/quiz.png"
                            alt="Quiz"
                            className="h-[22px] w-[22px] object-contain"
                          />
                        </div>

                        <span className="text-[20px] font-[500] leading-none text-[#B27339]">
                          Take Quiz
                        </span>
                      </div>

                      <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#B98A60]">
                        <img
                          src="/icons/arrow-up-right.png"
                          alt=""
                          className="h-[14px] w-[14px] object-contain"
                        />
                      </span>
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};
export default ModulesDetailPage;