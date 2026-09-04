// src/app/support/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import { useLearningData } from "@/lib/useLearningData";

export default function Page() {
  const learning = useLearningData();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    description: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Support form:", formData);
  };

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
              <p className="text-base font-[500]  leading-[22px] text-[#0B203F] sm:text-[18px]">
                Good Morning {learning.greetingName}
              </p>

              <h1 className="text-xl font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
                {learning.gradeLabel || "Student"}
              </h1>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <NotificationDropdown />
              <Profilebutton />
            </div>
          </header>

          {/* Title */}
          <div className="mb-8 flex min-h-[58px] items-center rounded-[24px] border border-[#DCCFC3] px-4 sm:px-[28px]">
            <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
              Support
            </h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full max-w-[900px]">
            <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
              
              {/* Name */}
              <div>
                <label className="mb-3 block text-[16px] font-[500] text-[#0B203F]">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter name"
                  className="h-[54px] w-full rounded-full bg-white px-6 text-[15px] text-[#0B203F] outline-none placeholder:text-[#A7A2AB] sm:h-[56px] sm:px-7"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-3 block text-[16px] font-[500] text-[#0B203F]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className="h-[54px] w-full rounded-full bg-white px-6 text-[15px] text-[#0B203F] outline-none placeholder:text-[#A7A2AB] sm:h-[56px] sm:px-7"
                />
              </div>

              {/* Subject */}
              <div className="md:col-span-2">
                <label className="mb-3 block text-[16px] font-[500] text-[#0B203F]">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="h-[54px] w-full rounded-full bg-white px-6 text-[15px] text-[#0B203F] outline-none placeholder:text-[#A7A2AB] sm:h-[56px] sm:px-7"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="mb-3 block text-[16px] font-[500] text-[#0B203F]">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter description here"
                  rows={8}
                  className="min-h-[180px] w-full resize-none rounded-[24px] bg-white px-6 py-5 text-[15px] text-[#0B203F] outline-none placeholder:text-[#A7A2AB] sm:px-7"
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-10 inline-flex h-[48px] w-full max-w-[220px] items-center justify-center rounded-full bg-[#0B203F] px-10 text-[16px] font-[600] text-white transition hover:opacity-95 sm:mt-12 sm:w-auto sm:min-w-[200px]"
            >
              Send
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
