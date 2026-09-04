// app/faqs/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import { useLearningData } from "@/lib/useLearningData";

const commonAnswer =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.";

const faqItems = [
  { question: "How do I unlock the next module?", answer: commonAnswer },
  { question: "Why is my next module locked?", answer: commonAnswer },
  { question: "Can I skip a module?", answer: commonAnswer },
  { question: "Can I return to a completed module?", answer: commonAnswer },
  { question: "Do I need to watch the entire video?", answer: commonAnswer },
  { question: "Why is my next module locked?", answer: commonAnswer },
  { question: "Can I skip a module?", answer: commonAnswer },
  { question: "Can I return to a completed module?", answer: commonAnswer },
];

const Page = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const learning = useLearningData();

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <div className="min-h-screen lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <main className="px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]">
          
          {/* Header */}
          <header className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-base font-[500] leading-[22px] text-[#7C6A9A] sm:text-[18px]">
                Good Morning {learning.greetingName}
              </p>

              <h1 className="text-xl font-[600] leading-[30px] text-[#A46532] sm:text-[24px]">
                {learning.gradeLabel || "Student"}
              </h1>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <NotificationDropdown />
              <Profilebutton />
            </div>
          </header>

          {/* Title */}
          <div className="mb-8">
            <div className="flex min-h-[58px] items-center rounded-[24px] border border-[#DCCFC3] px-4 sm:px-[28px]">
              <h1 className="text-[22px] font-[500] leading-none text-[#19162F]">
                FAQs
              </h1>
            </div>
          </div>

          {/* Heading + Search */}
          <div className="mt-7 flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
            <h2 className="max-w-[700px] text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#A76B3C] sm:text-[32px]">
              Find answers about modules, quizzes, progress tracking, and Smart
              Coach.
            </h2>

            <div className="flex h-[56px] w-full max-w-[345px] items-center rounded-full border border-[#A76B3C] bg-transparent px-6">
              <input
                type="text"
                placeholder="Search here..."
                className="flex-1 bg-transparent text-[15px] text-[#2B2B2B] outline-none placeholder:text-[#5A524B]"
              />
              <img
                src="/icons/search.png"
                alt="Search"
                className="h-6 w-6 object-contain"
              />
            </div>
          </div>

          {/* FAQs */}
          <div className="mt-14">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={`${item.question}-${index}`}
                  className="border-t border-[#E5D6C7]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <div className="pr-2">
                      <h3
                        className={`${
                          isOpen
                            ? "text-[26px] font-semibold text-[#181818]"
                            : "text-[22px] font-normal text-[#181818]"
                        } leading-[1.25]`}
                      >
                        {item.question}
                      </h3>

                      {isOpen && (
                        <p className="mt-4 max-w-[980px] text-[16px] leading-[1.45] text-[#9A9AA6]">
                          {item.answer}
                        </p>
                      )}
                    </div>

                    <span className="mt-1 shrink-0 text-[34px] font-light leading-none text-[#A76B3C]">
                      +
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Page;
