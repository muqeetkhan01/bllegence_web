// components/parent-module-details.jsx
"use client";

import React from "react";
import Image from "next/image";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";

const summaryCards = [
  {
    id: 1,
    value: "20",
    label: "Lessons",
    icon: "/icons/hand.png",
  },
  {
    id: 2,
    value: "01",
    label: "Quiz",
    icon: "/icons/quiz.png",
  },
  {
    id: 3,
    value: "5.0",
    label: "Hours",
    icon: "/icons/clock.png",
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

export default function ParentModuleDetails() {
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
              Good Morning Sarah ☀️
            </p>
            <h1 className="text-[22px] font-[600] leading-[30px] text-[#A46532] sm:text-[24px]">
              Grade 2 Student
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <NotificationDropdown />
            <Profilebutton />
          </div>
        </header>

        <div className="mb-6 flex min-h-[56px] flex-col gap-2 rounded-[24px] border border-[#DCCFC3] px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-[28px] sm:py-0">
          <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
            Module Details
          </h2>

          <p className="text-left text-[12px] font-[500] text-[#7C6A9A] sm:text-right sm:text-[15px]">
            Complete One module to unlock next
          </p>
        </div>

        <section className="rounded-[24px] bg-white/70 px-4 py-8 shadow-[0_2px_10px_rgba(0,0,0,0.02)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="mx-auto flex max-w-[620px] flex-col items-center text-center">
            <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full bg-[#F7EFE7] sm:h-[110px] sm:w-[110px]">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12">
                <Image
                  src="/icons/book.png"
                  alt="Module"
                  fill
                  className="object-contain opacity-70"
                />
              </div>
            </div>

            <h3 className="mt-6 text-[24px] font-[500] leading-[32px] text-[#19162F] sm:text-[32px] sm:leading-[40px]">
              <span className="font-semibold text-[#A76B3C]">03.</span>{" "}
              Introduction to Self-Awareness
            </h3>
          </div>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {summaryCards.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[22px] border border-[#D8C8BB] bg-transparent px-4 py-5 sm:px-5 sm:py-6"
                >
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-[12px] bg-white">
                    <div className="relative h-5 w-5">
                      <Image
                        src={item.icon}
                        alt={item.label}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <h4 className="text-[24px] font-[600] leading-none text-[#A76B3C] sm:text-[26px]">
                    {item.value}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[18px] text-[#3E3548] sm:text-[16px]">
                    {item.label}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 space-y-6 text-[15px] leading-[26px] text-[#9B98A5] sm:text-[16px]">
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry&apos;s standard dummy
                text ever since 1966. Lorem Ipsum is simply dummy text of the
                printing and typesetting industry.
              </p>

              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry&apos;s standard dummy
                text ever since 1966. Lorem Ipsum is simply dummy text of the
                printing and typesetting industry. Lorem Ipsum has been the
                industry&apos;s standard dummy text ever since 1966. Lorem Ipsum is
                simply dummy text of the printing and typesetting industry.
              </p>

              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry&apos;s standard dummy
                text ever since 1966. Lorem Ipsum is simply dummy text of the
                printing and typesetting industry.
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-[24px] font-semibold leading-[30px] text-[#19162F]">
              All Lessons
            </h3>

            <div className="space-y-4">
              {lessons.map((lesson) => (
                <article
                  key={lesson.id}
                  className="flex items-center gap-4 rounded-[22px] bg-white/80 px-4 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] sm:px-5"
                >
                  <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#FBF3EC]">
                    <div className="relative h-6 w-6">
                      <Image
                        src="/icons/hand.png"
                        alt="Lesson"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="truncate text-[18px] font-[500] leading-[24px] text-[#19162F] sm:text-[20px]">
                      {lesson.title}
                    </h4>
                    <p className="mt-1 text-[14px] text-[#A6A0AC] sm:text-[16px]">
                      {lesson.duration}
                    </p>
                  </div>

                  {lesson.completed ? (
                    <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#39D18C] sm:h-[48px] sm:w-[48px]">
                      <div className="relative h-5 w-5 sm:h-6 sm:w-6">
                        <Image
                          src="/icons/tick.png"
                          alt="Completed"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#A76B3C] sm:h-[48px] sm:w-[48px]"
                    >
                      <div className="relative h-5 w-5 sm:h-5 sm:w-6">
                        <Image
                          src="/icons/arrow-up-right.png"
                          alt="Open"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </button>
                  )}
                </article>
              ))}

              <button
                type="button"
                className="flex w-full items-center gap-4 rounded-[22px] border border-[#A76B3C] bg-transparent px-4 py-5 text-[#A76B3C] sm:px-5"
              >
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-white">
                  <div className="relative h-6 w-6">
                    <Image
                      src="/icons/quiz.png"
                      alt="Quiz"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="flex-1 text-center text-[20px] font-[500] sm:text-[22px]">
                  Take Quiz
                </div>

                <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#A76B3C] sm:h-[48px] sm:w-[48px]">
                  <div className="relative h-5 w-5 sm:h-6 sm:w-6">
                    <Image
                      src="/icons/arrow-up-right.png"
                      alt="Open"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}