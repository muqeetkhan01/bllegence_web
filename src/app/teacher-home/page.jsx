// app/students/page.jsx
"use client";

import React, { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import StudentsDetail from "@/components/studentsdetail";
import { useLearningData } from "@/lib/useLearningData";

const stats = [
  {
    icon: "/icons/total-students.png",
    value: "120",
    label: "Total Students",
  },
  {
    icon: "/icons/at-risk.png",
    value: "15",
    label: "At Risk",
  },
  {
    icon: "/icons/book.png",
    value: "110",
    label: "Total Active Today",
  },
];

const students = Array.from({ length: 10 }).map((_, index) => ({
  id: index + 1,
  name: "Student Name",
  grade: "Grade 2",
  progress: "90%",
  image: "/avatar.png",
  summary:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
}));

export default function Page() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const studentList = useMemo(() => students, []);
  const learning = useLearningData();

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <div className="min-h-screen lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <main className="px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]">
          {selectedStudent ? (
            <StudentsDetail
              student={selectedStudent}
              headerTitle="Student Detail"
            />
          ) : (
            <>
              {/* Header */}
              <header className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-base font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
                    Good Morning {learning.greetingName}
                  </p>

                  <h1 className="text-xl font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
                    {learning.gradeLabel || "Teacher"}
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
                  <h1 className="text-[22px] font-[500] leading-none text-[#0B203F]">
                    Students
                  </h1>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-8 flex flex-wrap gap-4 sm:gap-6">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="h-[190px] w-full rounded-[28px] border border-[#D6CCC2] px-7 py-5 sm:w-[210px]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-white">
                      <img
                        src={item.icon}
                        alt={item.label}
                        className="h-[22px] w-[22px] object-contain"
                      />
                    </div>

                    <h3 className="mt-6 text-[22px] font-semibold text-[#0B203F]">
                      {item.value}
                    </h3>

                    <p className="text-[15px] text-[#333333]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Search */}
              <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <h2 className="text-[22px] font-semibold text-[#0B203F]">
                  All Students
                </h2>

                <div className="flex h-[56px] w-full items-center rounded-full border border-[#0B203F] bg-transparent px-6 lg:w-[430px]">
                  <input
                    placeholder="Search here..."
                    className="flex-1 bg-transparent text-[15px] text-[#222222] outline-none placeholder:text-[#7A7A7A]"
                  />
                  <img
                    src="/icons/search.png"
                    alt="Search"
                    className="h-6 w-6 object-contain"
                  />
                </div>
              </div>

              {/* Students List */}
              <div className="mt-8 grid max-w-[1100px] grid-cols-1 gap-5 xl:grid-cols-2">
                {studentList.map((student) => (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => setSelectedStudent(student)}
                    className="flex items-center justify-between rounded-[24px] bg-white px-5 py-4 text-left shadow-[0_8px_35px_rgba(0,0,0,0.05)] transition-all"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <img
                        src={student.image}
                        alt={student.name}
                        className="h-14 w-14 shrink-0 rounded-full object-cover"
                      />

                      <div className="min-w-0">
                        <h3 className="truncate text-[18px] font-medium text-[#262626]">
                          {student.name}
                        </h3>
                        <p className="text-[16px] text-[#A0A0A0]">
                          {student.grade}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <h3 className="text-[22px] font-semibold text-[#0B203F]">
                        {student.progress}
                      </h3>
                      <p className="text-[14px] text-[#B4B4B4]">
                        Progress
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
