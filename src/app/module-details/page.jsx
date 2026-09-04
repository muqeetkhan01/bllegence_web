"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import QuizPage from "@/components/QuizPage";
import QuizResult from "@/components/QuizResult";
import Profilebutton from "@/components/Profilebutton";
import { fetchModule } from "@/lib/modules";
import { useLearningData } from "@/lib/useLearningData";

const LoadingPanel = ({ message }) => (
  <div className="mt-5 rounded-[20px] bg-white px-6 py-10 text-center shadow-sm">
    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#F3E6DA] border-t-[#0B203F]" />
    <p className="text-[14px] font-semibold text-[#0B203F]">{message}</p>
  </div>
);

const StatCard = ({ item }) => {
  return (
    <div className="h-[155px] rounded-[18px] border border-[#D9C2AD] bg-transparent px-[20px] py-[20px]">
      <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-white">
        <img src={item.icon} alt={item.label} className="h-[22px] w-[22px] object-contain" />
      </div>
      <h3 className="mt-[28px] text-[27px] font-[500] leading-none text-[#0B203F]">
        {item.value}
      </h3>
      <p className="mt-[8px] text-[14px] font-[400] leading-none text-[#0B203F]">
        {item.label}
      </p>
    </div>
  );
};

const LessonRow = ({ lesson, moduleId, index }) => {
  return (
    <Link
      href={`/lesson-details?moduleId=${moduleId}&lessonId=${lesson.id}`}
      className="flex min-h-[82px] items-center justify-between rounded-[20px] bg-white px-[24px] py-[18px]"
    >
      <div className="flex min-w-0 items-center gap-[16px]">
        <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#FBF5EF]">
          <img src="/icons/hand.png" alt="" className="h-[22px] w-[22px] object-contain" />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-[18px] font-[500] leading-none text-[#0B203F]">
            {lesson.title || `Lesson ${index + 1}`}
          </h3>
          <p className="mt-[10px] text-[14px] font-[400] leading-none text-[#A7A2AB]">
            {lesson.duration || lesson.type || "Lesson"}
          </p>
        </div>
      </div>

      <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#B58C56]">
        <img src="/icons/arrow-up-right.png" alt="" className="h-[14px] w-[14px] object-contain" />
      </span>
    </Link>
  );
};

const ModulesDetailPage = () => {
  const [activeView, setActiveView] = useState("module");
  const [module, setModule] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
  const [status, setStatus] = useState({ type: "loading", message: "Loading module..." });
  const learning = useLearningData();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const moduleId = params.get("moduleId");

    if (!moduleId) {
      if (learning.activeModule) {
        setModule(learning.activeModule);
        setStatus({ type: "ready", message: "" });
        return;
      }

      if (learning.status.type === "loading") {
        setStatus({ type: "loading", message: "Loading assigned module..." });
        return;
      }

      setStatus({
        type: "error",
        message: learning.status.message || "No assigned module was found.",
      });
      return;
    }

    fetchModule(moduleId)
      .then((item) => {
        setModule(item);
        setStatus({
          type: item ? "ready" : "error",
          message: item ? "" : "Module was not found.",
        });
      })
      .catch((error) =>
        setStatus({ type: "error", message: error.message || "Unable to load module." })
      );
  }, [learning.activeModule, learning.status.message, learning.status.type]);

  const lessons = module?.lessons || [];
  const quizzes = module?.quizzes || [];
  const quizCount = quizzes.length || (module?.quizQuestions?.length ? 1 : 0);
  const hasQuiz = quizCount > 0;
  const stats = [
    { icon: "/icons/hand.png", value: String(lessons.length), label: "Lessons" },
    { icon: "/icons/quiz.png", value: String(quizCount).padStart(2, "0"), label: "Quiz" },
    { icon: "/icons/fire.png", value: module?.estimatedTime || "-", label: "Time" },
  ];

  return (
    <div className="min-h-screen bg-[#F7F0E9]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      <Sidebar />
      <div className="min-h-screen lg:ml-[245px]">
        <main className="px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="mt-3.5 text-base font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
                Good Morning {learning.greetingName}
              </p>
              <h1 className="text-xl font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
                {learning.gradeLabel || "Student"}
              </h1>
            </div>
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <NotificationDropdown />
              <Profilebutton />
            </div>
          </header>

          {status.type === "loading" ? (
            <LoadingPanel message={status.message} />
          ) : status.message ? (
            <div className="mt-5 rounded-[20px] bg-white px-6 py-5 text-[14px] font-semibold text-[#A7442F]">
              {status.message}
            </div>
          ) : activeView === "quiz" ? (
            <div className="mt-5">
              <QuizPage
                quiz={activeQuiz || quizzes[0]}
                onBack={() => setActiveView("module")}
                onComplete={(result) => {
                  setQuizResult(result);
                  setActiveView("quiz-result");
                }}
              />
            </div>
          ) : activeView === "quiz-result" ? (
            <div className="mt-5">
              <QuizResult result={quizResult} onBackToModule={() => setActiveView("module")} />
            </div>
          ) : (
            <>
              <div className="mt-5 flex min-h-[62px] items-center justify-between rounded-[28px] border border-[#D6CCC2] px-6 sm:px-8">
                <h2 className="text-[22px] font-[500] leading-none text-[#222222]">Module Details</h2>
                <p className="hidden text-[14px] font-[400] leading-none text-[#7F6AAE] lg:block">
                  Lessons are part of this module
                </p>
              </div>

              <section className="mt-6 flex min-h-[250px] flex-col items-center justify-center rounded-[20px] bg-white px-6 py-8">
                <div className="flex h-[96px] w-[96px] items-center justify-center overflow-hidden rounded-full bg-[#FBF4ED]">
                  <img src={module.coverImageUrl || "/icons/book.png"} alt="Module" className="h-full w-full object-cover" />
                </div>
                <h2 className="mt-[34px] text-center text-[24px] font-[400] leading-tight text-[#0B203F] sm:text-[28px]">
                  <span className="font-semibold text-[#B58C56]">
                    {String(module.displayOrder || 1).padStart(2, "0")}.
                  </span>{" "}
                  {module.title}
                </h2>
              </section>

              <div className="mt-9 grid grid-cols-1 gap-0 xl:grid-cols-2 xl:gap-[42px]">
                <section className="w-full">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {stats.map((item) => <StatCard key={item.label} item={item} />)}
                  </div>
                  <div className="mt-9 space-y-6 text-[15px] font-[400] leading-[1.45] text-[#A7A2AB]">
                    <p>{module.description || "No description added yet."}</p>
                    {module.learningObjectives?.length ? (
                      <ul className="list-disc space-y-2 pl-5">
                        {module.learningObjectives.map((objective) => (
                          <li key={objective}>{objective}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </section>

                <section className="w-full">
                  <h2 className="mb-[18px] text-[24px] font-semibold leading-none text-[#0B203F]">
                    All Lessons
                  </h2>
                  <div className="space-y-[14px]">
                    {lessons.length ? (
                      lessons.map((lesson, index) => (
                        <LessonRow key={lesson.id} lesson={lesson} moduleId={module.id} index={index} />
                      ))
                    ) : (
                      <div className="rounded-[20px] bg-white px-[24px] py-[24px] text-[14px] font-semibold text-[#0B203F]">
                        No lessons have been added to this module yet.
                      </div>
                    )}
                    {hasQuiz ? (
                      quizzes.map((quiz, index) => (
                        <button
                          key={quiz.id || index}
                          type="button"
                          onClick={() => {
                            setActiveQuiz(quiz);
                            setQuizResult(null);
                            setActiveView("quiz");
                          }}
                          className="flex min-h-[84px] w-full items-center justify-between rounded-[20px] border border-[#B58C56] bg-transparent px-[24px] py-[18px]"
                        >
                          <span className="min-w-0 text-left">
                            <span className="block truncate text-[20px] font-[500] leading-none text-[#B58C56]">
                              {quiz.title || `Quiz ${index + 1}`}
                            </span>
                            <span className="mt-2 block text-[13px] font-[500] text-[#0B203F]">
                              {quiz.questionCount || quiz.questions?.length || 0} questions
                              {quiz.passingScore ? ` - pass ${quiz.passingScore}%` : ""}
                            </span>
                          </span>
                          <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border border-[#B58C56]">
                            <img src="/icons/arrow-up-right.png" alt="" className="h-[14px] w-[14px] object-contain" />
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="rounded-[20px] border border-[#B58C56] bg-transparent px-[24px] py-[24px] text-[14px] font-semibold text-[#0B203F]">
                        No quizzes have been added to this module yet.
                      </div>
                    )}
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
