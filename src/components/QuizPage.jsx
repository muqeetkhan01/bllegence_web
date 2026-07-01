// src/components/QuizPage.jsx
"use client";

import React, { useState } from "react";

const options = [
  {
    id: "A",
    label: "Michael Jordan",
  },
  {
    id: "B",
    label: "Kobe Bryant",
  },
  {
    id: "C",
    label: "Wilt Chamberlain",
  },
  {
    id: "D",
    label: "LeBron James",
  },
];

const QuizPage = ({ onBack, onComplete }) => {
  const [selectedOption, setSelectedOption] = useState("C");

  return (
    <div
      className="w-full"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <div className="mb-[24px] flex min-h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
          Quiz
        </h2>
      </div>

      <section className="rounded-[16px] border border-[#D8CFC7] bg-transparent px-5 py-[22px] sm:px-[34px]">
        <div className="h-[12px] overflow-hidden rounded-full bg-white">
          <div className="h-full w-[42%] rounded-full bg-[#A76B3C]" />
        </div>

        <div className="mt-[46px] flex items-center justify-between gap-4">
          <h3 className="text-[20px] font-[500] leading-none text-[#A76B3C]">
            Question # 05
          </h3>

          <p className="text-[22px] font-[600] leading-none text-[#A76B3C]">
            05/10
          </p>
        </div>

        <h1 className="mx-auto mt-[34px] max-w-[900px] text-center text-[24px] font-[500] leading-[32px] text-[#19162F]">
          Which player holds the record for the most points scored in a single
          NBA game?
        </h1>

        <div className="mt-[34px] text-center">
          <div className="text-[32px] font-[500] leading-none tracking-[5px] text-[#A76B3C]">
            02 : 30 :15
          </div>

          <div className="mt-[8px] flex justify-center gap-[18px] text-[10px] font-[400] leading-none text-[#969AA8]">
            <span>Hours</span>
            <span>Minutes</span>
            <span>Seconds</span>
          </div>
        </div>
      </section>

      <section className="mt-[34px] grid grid-cols-1 gap-x-[26px] gap-y-[24px] lg:grid-cols-2">
        {options.map((option) => {
          const isSelected = selectedOption === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedOption(option.id)}
              className={`flex min-h-[68px] items-center justify-between rounded-[18px] px-[34px] text-left shadow-sm transition ${
                isSelected
                  ? "border border-[#A76B3C] bg-white text-[#A76B3C]"
                  : "border border-transparent bg-white text-[#19162F]"
              }`}
            >
              <span className="text-[22px] font-[500] leading-none">
                <span
                  className={`mr-[8px] text-[17px] font-[400] ${
                    isSelected ? "text-[#A76B3C]" : "text-[#969AA8]"
                  }`}
                >
                  {option.id}.
                </span>
                {option.label}
              </span>

              <span
                className={`flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full ${
                  isSelected ? "bg-[#A76B3C]" : "bg-[#F0F0F0]"
                }`}
              >
                {isSelected && (
                  <img
                    src="/icons/tick.png"
                    alt=""
                    className="h-[14px] w-[14px] object-contain"
                  />
                )}
              </span>
            </button>
          );
        })}
      </section>

      <div className="mt-[68px] flex flex-col items-stretch justify-end gap-[12px] sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="h-[48px] rounded-full bg-[#282828] px-[72px] text-[16px] font-[600] text-white"
        >
          Back
        </button>

        <button
          type="button"
          onClick={onComplete}
          className="h-[48px] rounded-full bg-[#A76B3C] px-[34px] text-[16px] font-[600] text-white"
        >
          Saved &amp; Next Question
        </button>
      </div>
    </div>
  );
};

export default QuizPage;