"use client";

import React from "react";
import Link from "next/link";
import Sidebar from "../../components/Sidebar";
import NotificationDropdown from "../../components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import { ChildSelector, LearningStatus } from "@/components/LearningDataControls";
import { useLearningData } from "@/lib/useLearningData";

const LoadingPanel = ({ message }) => (
  <div className="rounded-[20px] bg-white px-6 py-10 text-center shadow-sm">
    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#F3E6DA] border-t-[#A76B3C]" />
    <p className="text-[14px] font-semibold text-[#7C6A9A]">{message}</p>
  </div>
);

const ModulesPage = () => {
  const learning = useLearningData();
  const modules = learning.modules;
  const status = learning.status;

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-base font-[500] leading-[22px] text-[#7C6A9A] sm:text-lg">
              Good Morning {learning.greetingName}
            </p>

            <h1 className="text-xl font-[600] leading-[30px] text-[#A46532] sm:text-2xl">
              {learning.gradeLabel || "Student"}
            </h1>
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

        <div className="mb-[20px] flex min-h-[56px] items-center justify-between rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
          <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
            All Modules
          </h2>

          <p className="hidden text-[14px] font-[400] leading-none text-[#7C6A9A] sm:block">
            Complete one module to unlock the next
          </p>
        </div>

        {status.type === "loading" ? <LoadingPanel message={status.message} /> : <LearningStatus status={status} />}

        <div className="grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((module, index) => (
            <Link
              key={module.id}
              href={`/module-details?moduleId=${module.id}`}
              className="block min-h-[215px] rounded-[20px] bg-white px-[28px] py-[30px] shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-[30px] flex items-start justify-between">
                <span className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#EFE7E0] bg-[#FBF6EE] text-[22px] font-[500] leading-none text-[#A46532] shadow-sm">
                  {String(module.displayOrder || index + 1).padStart(2, "0")}
                </span>

                <img
                  src={module.coverImageUrl || "/icons/book.png"}
                  alt=""
                  className="h-[38px] w-[38px] rounded-full object-cover opacity-80"
                />
              </div>

              <h3 className="max-w-[190px] text-[22px] font-[600] leading-[24px] text-[#19162F]">
                {module.title}
              </h3>

              <p className="mt-[10px] text-[14px] font-[500] leading-none text-[#A7A2AB]">
                {module.lessonCount} lessons · {module.estimatedTime || "Self paced"}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ModulesPage;
