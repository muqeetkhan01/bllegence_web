// src/app/support/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";

export default function Page() {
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
      className="min-h-screen bg-[#F8EFE8]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <div className="min-h-screen lg:ml-[250px]">
        <main className="px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <header className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[16px] font-[500] leading-[22px] text-[#7C6A9A] sm:text-[18px]">
                Good Morning Sarah ☀️
              </p>
                 <h2 className="mt-2 text-[28px] font-semibold leading-none text-[#A76B3C] sm:text-[22px]">
                Grade 2 Student
              </h2>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <NotificationDropdown />
              <Profilebutton />
            </div>
          </header>

          <div className="mb-8 flex min-h-[56px] items-center rounded-[24px] border border-[#DCCFC3] px-5 sm:px-[28px]">
            <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
              Support
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="max-w-[900px]">
            <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
              <div>
                <label className="mb-3 block text-[16px] font-[500] text-[#19162F]">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter name"
                  className="h-[56px] w-full rounded-full bg-white px-7 text-[15px] text-[#19162F] outline-none placeholder:text-[#A7A2AB]"
                />
              </div>

              <div>
                <label className="mb-3 block text-[16px] font-[500] text-[#19162F]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className="h-[56px] w-full rounded-full bg-white px-7 text-[15px] text-[#19162F] outline-none placeholder:text-[#A7A2AB]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-3 block text-[16px] font-[500] text-[#19162F]">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="h-[56px] w-full rounded-full bg-white px-7 text-[15px] text-[#19162F] outline-none placeholder:text-[#A7A2AB]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-3 block text-[16px] font-[500] text-[#19162F]">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter description here"
                  rows={8}
                  className="min-h-[180px] w-full resize-none rounded-[24px] bg-white px-7 py-5 text-[15px] text-[#19162F] outline-none placeholder:text-[#A7A2AB]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-12 inline-flex h-[45px] min-w-[200px] items-center justify-center rounded-full bg-[#A76B3C] px-10 text-[16px] font-[600] text-white transition hover:opacity-95"
            >
              Send
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}