// src/app/modules/page.jsx
import React from "react";
import Link from "next/link";
import Sidebar from "../../components/Sidebar";
import NotificationDropdown from "../../components/Notifications";
import Profilebutton from "@/components/Profilebutton";

const modules = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  number: "01",
  title: "Introduction to Self-Awareness",
  score: "90%",
  icon: "/icons/book.png",
  starIcon: "/icons/stars.png",
}));

const ModulesPage = () => {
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
              Good Morning Sarah ☀️
            </p>

            <h1 className="text-xl font-[600] leading-[30px] text-[#A46532] sm:text-2xl">
              Grade 2 Student
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <NotificationDropdown />

            <Profilebutton />
          </div>
        </header>

        <div className="mb-[20px] flex min-h-[56px] items-center justify-between rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
          <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
            All Modules
          </h2>

          <p className="hidden text-[14px] font-[400] leading-none text-[#7C6A9A] sm:block">
            Complete One module to unlock next
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => (
            <Link
              key={module.id}
              href="/module-details"
              className="block min-h-[215px] rounded-[20px] bg-white px-[28px] py-[30px] shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-[38px] flex items-start justify-between">
                <span className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#EFE7E0] bg-[#FBF6EE] text-[22px] font-[500] leading-none text-[#A46532] shadow-sm">
                  {module.number}
                </span>

                <img
                  src={module.icon}
                  alt=""
                  className="h-[28px] w-[28px] object-contain opacity-70"
                />
              </div>

              <h3 className="max-w-[190px] text-[22px] font-[600] leading-[24px] text-[#19162F]">
                {module.title}
              </h3>

              <p className="mt-[10px] flex items-center gap-[5px] text-[18px] font-[400] leading-none text-[#A7A2AB]">
                <img
                  src={module.starIcon}
                  alt=""
                  className="h-[18px] w-[18px] object-contain"
                />
                {module.score}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ModulesPage;