// components/studentsdetail.jsx
import React from "react";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";

const masteredSkills = [
  { value: "80%", label: "Vocabulary" },
  { value: "90%", label: "Concept Application" },
  { value: "60%", label: "Critical Thinking" },
];

const developingSkills = [
  { value: "80%", label: "Vocabulary" },
  { value: "90%", label: "Concept Application" },
];

const strugglingSkills = [{ value: "10%", label: "Vocabulary" }];

function SkillCard({ value, label, color }) {
  return (
    <div
      className={`flex h-[112px] w-[120px] flex-col justify-center rounded-[22px] border bg-white px-[18px] ${
        color === "green"
          ? "border-[#34D399]"
          : color === "yellow"
          ? "border-[#F59E0B]"
          : "border-[#EF4444]"
      }`}
    >
      <div
        className={`text-[28px] font-semibold leading-none ${
          color === "green"
            ? "text-[#34D399]"
            : color === "yellow"
            ? "text-[#F59E0B]"
            : "text-[#EF4444]"
        }`}
      >
        {value}
      </div>

      <div className="mt-4 text-[15px] leading-[1.05] text-[#2A2438]">
        {label}
      </div>
    </div>
  );
}

export default function StudentsDetail({ student, headerTitle = "Student Detail" }) {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[16px] leading-none text-[#7F6AAE] sm:text-[18px]">
            Good Morning Sarah ☀️
          </p>

          <h2 className="mt-2 text-[28px] font-semibold leading-none text-[#A76B3C] sm:text-[22px]">
            Grade 2 Student
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <NotificationDropdown />
          <Profilebutton />
        </div>
      </div>

      <div className="mt-5">
        <div className="flex h-[62px] items-center rounded-[28px] border border-[#D6CCC2] px-6 sm:px-8">
          <h1 className="text-[22px] font-medium text-[#222222]">
            {headerTitle}
          </h1>
        </div>
      </div>

      <div className="mx-auto mt-[68px] flex max-w-[980px] flex-col items-center">
        <div className="h-[140px] w-[140px] overflow-hidden rounded-full border-[2px] border-[#A76B3C]">
          <img
            src={student?.image || "/avatar.png"}
            alt={student?.name || "Student Name"}
            className="h-full w-full rounded-full object-cover"
          />
        </div>

        <h2 className="mt-5 text-center text-[28px] font-medium leading-none text-[#A76B3C]">
          {student?.name || "Student Name"}
        </h2>

        <p className="mt-2 text-center text-[18px] leading-none text-[#9D97AA]">
          {student?.grade || "Grade 2"}
        </p>
      </div>

      <div className="mt-[46px] rounded-[24px] bg-[#A76B3C]/10 border border-[#BB8752] px-5 py-5 sm:px-7 sm:py-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-[22px] font-semibold text-[#222222]">
              Heading about the student
            </h3>
          </div>

          <div className="inline-flex h-[42px] items-center rounded-full bg-white px-5 text-[15px] font-medium text-[#A76B3C]">
            Summary
          </div>
        </div>

        <p className="mt-5 max-w-[1000px] text-[16px] leading-[1.45] text-[#9A9AA6]">
          {student?.summary ||
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry."}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 xl:grid-cols-[1.6fr_1.1fr_0.95fr]">
        <div>
          <h3 className="text-[22px] font-semibold text-[#25213A]">
            Skills Mastered
          </h3>

          <div className="mt-5 flex flex-wrap gap-[14px]">
            {masteredSkills.map((skill) => (
              <SkillCard
                key={`${skill.label}-${skill.value}`}
                value={skill.value}
                label={skill.label}
                color="green"
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[22px] font-semibold text-[#25213A]">
            Skills Developing
          </h3>

          <div className="mt-5 flex flex-wrap gap-[14px]">
            {developingSkills.map((skill) => (
              <SkillCard
                key={`${skill.label}-${skill.value}`}
                value={skill.value}
                label={skill.label}
                color="yellow"
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[22px] font-semibold text-[#25213A]">
            Skills Struggling
          </h3>

          <div className="mt-5 flex flex-wrap gap-[14px]">
            {strugglingSkills.map((skill) => (
              <SkillCard
                key={`${skill.label}-${skill.value}`}
                value={skill.value}
                label={skill.label}
                color="red"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}