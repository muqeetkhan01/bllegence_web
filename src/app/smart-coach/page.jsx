

// src/app/smart-coach/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import NewChat from "@/components/Newchat";
import Previouschat from "@/components/Previouschat";
import SmartCoachTabs from "@/components/SmartCoachTabs";
import Profilebutton from "@/components/Profilebutton";
import { useLearningData } from "@/lib/useLearningData";

const suggestions = [
  {
    title: "Explain confidence in a person",
    subtitle: "Summarize this lesson",
  },
  {
    title: "Suggest some codenames",
    subtitle: "for a project introducing flexible work arrangements",
  },
  {
    title: "Write a SQL query",
    subtitle: 'that adds a "status" column to an "orders" table',
  },
];

const ChatInput = () => {
  return (
    <div className="fixed bottom-[50px] left-4 right-4 z-40 flex items-center gap-[12px] lg:left-[280px] lg:right-[56px]">
      <div className="mx-auto flex w-full max-w-[1048px] items-center gap-[12px]">
        <div className="flex h-[60px] min-w-0 flex-1 items-center rounded-full border border-[#D8D4D0] bg-white px-[26px] shadow-sm">
          <input
            type="text"
            placeholder="Ask me anything..."
            className="h-full min-w-0 flex-1 bg-transparent text-[15px] font-[400] text-[#0B203F] outline-none placeholder:text-[#A7A2AB]"
          />

          <div className="flex shrink-0 items-center gap-[12px]">
            <button type="button" aria-label="Voice input">
              <img
                src="/icons/mic.png"
                alt=""
                className="h-[18.33px] w-[14.91px] object-contain opacity-70 [filter:brightness(0)_saturate(100%)_invert(65%)_sepia(10%)_saturate(419%)_hue-rotate(183deg)_brightness(91%)_contrast(87%)]"
              />
            </button>

            <button type="button" aria-label="Attach image">
              <img
                src="/icons/image.png"
                alt=""
                className="h-[18.46px] w-[18.45px] object-contain opacity-70 [filter:brightness(0)_saturate(100%)_invert(65%)_sepia(10%)_saturate(419%)_hue-rotate(183deg)_brightness(91%)_contrast(87%)]"
              />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#0B203F]"
          aria-label="Send message"
        >
          <img
            src="/icons/send.png"
            alt=""
            className="h-[18px] w-[18px] object-contain"
          />
        </button>
      </div>
    </div>
  );
};

const SmartCoachSuggestions = ({ onOpenChat }) => {
  return (
    <div className="flex min-h-[calc(100vh-194px)] w-full flex-col pb-[132px]">
      <section className="mx-auto w-full max-w-[1070px] flex-1 pt-[72px]">
        <h1 className="mb-[58px] text-center text-[30px] font-semibold leading-none text-[#0B203F] sm:text-[32px]">
          How can I help you my friend? 😊
        </h1>

        <div className="space-y-[16px]">
          {suggestions.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={onOpenChat}
              className="relative min-h-[94px] w-full rounded-[28px] border border-[#CFC7C0] bg-transparent px-[24px] py-[21px] pr-[58px] text-left transition hover:bg-white/30"
            >
              <h3 className="text-[16px] font-semibold leading-none text-[#0B203F]">
                {item.title}
              </h3>

              <p className="mt-[18px] text-[14px] font-[400] leading-none text-[#514C53]">
                {item.subtitle}
              </p>

              <img
                src="/icons/greyarrowup.png"
                alt=""
                className="absolute right-[26px] top-[25px] h-[8px] w-[8px] object-contain"
              />
            </button>
          ))}
        </div>
      </section>

      <ChatInput />
    </div>
  );
};

const SmartCoachPage = () => {
  const [activeTab, setActiveTab] = useState("suggestions");
  const learning = useLearningData();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-base font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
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

        <SmartCoachTabs activeTab={activeTab} onTabChange={handleTabChange} />

        {activeTab === "chat" ? (
          <NewChat />
        ) : activeTab === "previous" ? (
          <Previouschat />
        ) : (
          <SmartCoachSuggestions onOpenChat={() => setActiveTab("chat")} />
        )}
      </section>
    </main>
  );
};

export default SmartCoachPage;
