// src/app/faqs/page.jsx
"use client";

import React, { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import { useLearningData } from "@/lib/useLearningData";

const faqs = [
  {
    question: "How do I unlock the next module?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    question: "Why is my next module locked?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    question: "Can I skip a module?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    question: "Can I return to a completed module?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    question: "Do I need to watch the entire video?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    question: "Why is my next module locked?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    question: "Can I skip a module?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    question: "Can I return to a completed module?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];

const FaqItem = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="border-t border-[#E7D8CC]">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-[68px] w-full items-center justify-between gap-5 px-[30px] py-[18px] text-left"
      >
        <span
          className={`text-[21px] leading-[26px] text-[#0B203F] ${
            isOpen ? "font-[600]" : "font-[400]"
          }`}
        >
          {faq.question}
        </span>

        <span className="shrink-0 text-[36px] font-[300] leading-none text-[#0B203F]">
          {isOpen ? "+" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="px-[30px] pb-[28px]">
          <p className="max-w-[970px] text-[16px] font-[400] leading-[23px] text-[#969AA8]">
            {faq.answer}
          </p>
        </div>
      )}
    </div>
  );
};

const FaqsPage = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [search, setSearch] = useState("");
  const learning = useLearningData();

  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return faqs;
    }

    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>

            <h1 className="text-[22px] font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
              {learning.gradeLabel || "Student"}
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <NotificationDropdown />

            <Profilebutton />
          </div>
        </header>

        <div className="mb-[28px] flex h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
          <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
            FAQs
          </h2>
        </div>

        <section className="mb-[48px] flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <h1 className="max-w-[660px] text-[29px] font-semibold leading-[33px] text-[#0B203F]">
            Find answers about modules, quizzes, progress tracking, and Smart
            Coach.
          </h1>

          <div className="mt-[4px] flex h-[48px] w-full max-w-[345px] items-center rounded-full border border-[#0B203F] bg-transparent px-[24px]">
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search here..."
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] font-[400] text-[#0B203F] outline-none placeholder:text-[#514C53]"
            />

            <img
              src="/icons/search.png"
              alt=""
              className="h-[21px] w-[21px] object-contain"
            />
          </div>
        </section>

        <section className="w-full">
          {filteredFaqs.map((faq, index) => (
            <FaqItem
              key={`${faq.question}-${index}`}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex((currentIndex) =>
                  currentIndex === index ? -1 : index
                )
              }
            />
          ))}

          {filteredFaqs.length === 0 && (
            <div className="border-t border-[#E7D8CC] px-[30px] py-[28px]">
              <p className="text-[18px] font-[500] text-[#969AA8]">
                No FAQs found.
              </p>
            </div>
          )}

          <div className="border-t border-[#E7D8CC]" />
        </section>
      </section>
    </main>
  );
};

export default FaqsPage;
