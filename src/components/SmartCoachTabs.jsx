// src/components/SmartCoachTabs.jsx
"use client";

import React from "react";

const SmartCoachTabs = ({ activeTab, onTabChange }) => {
  const isNewChatActive = activeTab === "chat";
  const isPreviousChatsActive = activeTab === "previous";

  return (
    <div className="mb-[24px] flex min-h-[61px]  flex-col gap-3 rounded-[24px] border border-[#D8CFC7] bg-transparent px-[24px] py-3 sm:flex-row sm:items-center sm:justify-between sm:px-[30px] sm:py-0">
      <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
        Smart Coach
      </h2>

      <div className="flex flex-wrap items-center gap-[8px]">
<button
  type="button"
  onClick={() => onTabChange("chat")}
  className={`h-[30px] w-[136px] rounded-full text-[12px] leading-none shadow-sm transition ${
    isNewChatActive
      ? "border border-[#0B203F] bg-transparent font-[600] text-[#0B203F]"
      : "border border-[#E2D8CF] bg-white font-[500] text-[#0B203F]"
  }`}
>
  Start New Chat
</button>

  <button
    type="button"
    onClick={() => onTabChange("previous")}
    className={`h-[30px] w-[116px] rounded-full text-[12px] leading-none shadow-sm transition ${
      isPreviousChatsActive
        ? "bg-[#0B203F] font-[600] text-white"
        : "border border-[#E2D8CF] bg-white font-[500] text-[#0B203F]"
    }`}
  >
    Previous Chats
  </button>
      </div>
    </div>
  );
};

export default SmartCoachTabs;