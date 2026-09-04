// src/components/QuizResult.jsx
"use client";

import React from "react";

const QuizResult = ({ result, onBackToModule }) => {
  const scorePercent = Number(result?.scorePercent || 0);
  const passingScore = Number(result?.passingScore || 70);
  const passed = scorePercent >= passingScore;
  const scoreStats = [
    {
      value: `${result?.correctAnswers || 0}/${result?.totalQuestions || 0}`,
      label: "MCQs Correct",
    },
    {
      value: result?.quiz?.duration || "Self paced",
      label: "Time",
    },
  ];
  const categoryStats = result?.categoryStats?.length
    ? result.categoryStats
    : [{ label: "Module", correct: result?.correctAnswers || 0, total: result?.totalQuestions || 0 }];

  return (
    <div className="w-full" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      <div className="mb-[64px] flex min-h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
          Quiz Details
        </h2>
      </div>

      <section className="flex flex-col items-center">
        <div className="flex h-[180px] w-[180px] flex-col items-center justify-center rounded-full border border-[#A76B3C]">
          <h1 className="text-[34px] font-[500] leading-none text-[#A46532]">
            {scorePercent}%
          </h1>

          <p className="mt-[14px] text-[15px] font-[400] leading-none text-[#8D878F]">
            Total Score
          </p>
        </div>

        <div className={`mt-[22px] flex h-[34px] min-w-[102px] items-center justify-center rounded-full px-[28px] text-[14px] font-[600] leading-none text-white ${passed ? "bg-[#39D39F]" : "bg-[#D9534F]"}`}>
          {passed ? "Pass" : "Review"}
        </div>

        <div className="mt-[50px] grid w-full max-w-[485px] grid-cols-1 gap-[20px] sm:grid-cols-2">
          {scoreStats.map((item) => (
            <div
              key={item.label}
              className="flex min-h-[120px] flex-col items-center justify-center rounded-[16px] border border-[#F1D8C5] bg-white shadow-sm"
            >
              <h2 className="text-[32px] font-[500] leading-none text-[#A46532]">
                {item.value}
              </h2>

              <p className="mt-[16px] text-[16px] font-[400] leading-none text-[#8D878F]">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-[18px] grid w-full max-w-[485px] grid-cols-1 gap-[16px] sm:grid-cols-3">
          {categoryStats.map((item) => (
            <div
              key={item.label}
              className="flex min-h-[104px] flex-col items-center justify-center rounded-[14px] border border-[#E2C8B3] bg-transparent px-4"
            >
              <h3 className="text-[28px] font-[600] leading-none text-[#A46532]">
                {item.correct}/{item.total}
              </h3>

              <p className="mt-[12px] text-center text-[12px] font-[400] leading-none text-[#19162F]">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onBackToModule}
          className="mt-[72px] h-[46px] rounded-full bg-[#A76B3C] px-[30px] text-[16px] font-[600] leading-none text-white"
        >
          Back to module screen
        </button>
      </section>
    </div>
  );
};

export default QuizResult;
