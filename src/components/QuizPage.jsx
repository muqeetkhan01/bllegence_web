// src/components/QuizPage.jsx
"use client";

import React, { useMemo, useState } from "react";

const optionIdForIndex = (index) => String.fromCharCode(65 + index);

function isCorrect(question, selectedId) {
  if (!selectedId) return false;
  if (Array.isArray(question.correctOptionIds) && question.correctOptionIds.length) {
    return question.correctOptionIds.includes(selectedId);
  }
  if (Array.isArray(question.correctOptionIndexes) && question.correctOptionIndexes.length) {
    const selectedIndex = question.options.findIndex((option) => option.id === selectedId);
    return question.correctOptionIndexes.map(Number).includes(selectedIndex);
  }
  return false;
}

const QuizPage = ({ quiz, onBack, onComplete }) => {
  const questions = useMemo(() => quiz?.questions || [], [quiz]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  if (!questions.length) {
    return (
      <div className="rounded-[20px] bg-white px-6 py-8 text-center">
        <h2 className="text-[22px] font-[600] text-[#0B203F]">No quiz questions added</h2>
        <p className="mt-3 text-[14px] font-[500] text-[#0B203F]">
          This module has no quiz content yet.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-6 h-[46px] rounded-full bg-[#0B203F] px-[30px] text-[15px] font-[600] text-white"
        >
          Back to module
        </button>
      </div>
    );
  }

  const question = questions[currentIndex];
  const selectedOption = answers[question.id] || "";
  const progress = (currentIndex + 1) / questions.length;

  const completeQuiz = () => {
    const correctAnswers = questions.filter((item) => isCorrect(item, answers[item.id])).length;
    const categoryMap = new Map();
    questions.forEach((item) => {
      const key = item.category || "Module";
      const current = categoryMap.get(key) || { label: key, correct: 0, total: 0 };
      current.total += 1;
      if (isCorrect(item, answers[item.id])) current.correct += 1;
      categoryMap.set(key, current);
    });
    onComplete?.({
      quiz,
      correctAnswers,
      totalQuestions: questions.length,
      scorePercent: Math.round((correctAnswers / questions.length) * 100),
      passingScore: Number(quiz?.passingScore || 70),
      categoryStats: Array.from(categoryMap.values()),
    });
  };

  const goNext = () => {
    if (!selectedOption) return;
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((value) => value + 1);
      return;
    }
    completeQuiz();
  };

  return (
    <div className="w-full" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      <div className="mb-[24px] flex min-h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          {quiz?.title || "Quiz"}
        </h2>
      </div>

      <section className="rounded-[16px] border border-[#D8CFC7] bg-transparent px-5 py-[22px] sm:px-[34px]">
        <div className="h-[12px] overflow-hidden rounded-full bg-white">
          <div className="h-full rounded-full bg-[#0B203F]" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>

        <div className="mt-[46px] flex items-center justify-between gap-4">
          <h3 className="text-[20px] font-[500] leading-none text-[#0B203F]">
            Question # {(currentIndex + 1).toString().padStart(2, "0")}
          </h3>

          <p className="text-[22px] font-[600] leading-none text-[#0B203F]">
            {(currentIndex + 1).toString().padStart(2, "0")}/{questions.length.toString().padStart(2, "0")}
          </p>
        </div>

        <h1 className="mx-auto mt-[34px] max-w-[900px] text-center text-[24px] font-[500] leading-[32px] text-[#0B203F]">
          {question.prompt || question.question}
        </h1>

        <div className="mt-[34px] text-center">
          <div className="text-[22px] font-[500] leading-none text-[#0B203F]">
            {quiz?.duration || (quiz?.timeLimitMinutes ? `${quiz.timeLimitMinutes} min` : "Self paced")}
          </div>
          <div className="mt-[8px] text-[10px] font-[400] leading-none text-[#969AA8]">
            Quiz duration
          </div>
        </div>
      </section>

      <section className="mt-[34px] grid grid-cols-1 gap-x-[26px] gap-y-[24px] lg:grid-cols-2">
        {(question.options || []).map((option, index) => {
          const optionId = option.id || optionIdForIndex(index);
          const isSelected = selectedOption === optionId;

          return (
            <button
              key={optionId}
              type="button"
              onClick={() => setAnswers((current) => ({ ...current, [question.id]: optionId }))}
              className={`flex min-h-[68px] items-center justify-between rounded-[18px] px-[34px] text-left shadow-sm transition ${
                isSelected
                  ? "border border-[#0B203F] bg-white text-[#0B203F]"
                  : "border border-transparent bg-white text-[#0B203F]"
              }`}
            >
              <span className="text-[22px] font-[500] leading-none">
                <span className={`mr-[8px] text-[17px] font-[400] ${isSelected ? "text-[#0B203F]" : "text-[#969AA8]"}`}>
                  {optionId}.
                </span>
                {option.label}
              </span>

              <span className={`flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full ${isSelected ? "bg-[#0B203F]" : "bg-[#F0F0F0]"}`}>
                {isSelected && <img src="/icons/tick.png" alt="" className="h-[14px] w-[14px] object-contain" />}
              </span>
            </button>
          );
        })}
      </section>

      <div className="mt-[68px] flex flex-col items-stretch justify-end gap-[12px] sm:flex-row">
        <button
          type="button"
          onClick={currentIndex === 0 ? onBack : () => setCurrentIndex((value) => value - 1)}
          className="h-[48px] rounded-full bg-[#282828] px-[72px] text-[16px] font-[600] text-white"
        >
          Back
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={!selectedOption}
          className="h-[48px] rounded-full bg-[#0B203F] px-[34px] text-[16px] font-[600] text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {currentIndex < questions.length - 1 ? "Save & Next Question" : "Submit Quiz"}
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
