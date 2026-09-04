// src/components/Newchat.jsx
"use client";

import React from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import UserAvatar from "@/components/UserAvatar";

const coachMessage =
  "There are many programming languages in the market that are used in designing and building websites, various applications and other tasks. All these languages are popular in their place and in the way they are used, and many programmers learn and use them .";

const iconFilter =
  "[filter:brightness(0)_saturate(100%)_invert(65%)_sepia(10%)_saturate(419%)_hue-rotate(183deg)_brightness(91%)_contrast(87%)]";

const BookIcon = () => {
  return (
    <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] border border-[#0B203F] bg-transparent sm:h-[38px] sm:w-[38px]">
      <img
        src="/icons/book.png"
        alt=""
        className="h-[16px] w-[16px] object-contain sm:h-[18px] sm:w-[18px]"
      />
    </span>
  );
};

const UserBubble = ({ className = "" }) => {
  const { profile } = useAuth();

  return (
    <div
      className={`flex w-full items-center justify-end gap-[8px] sm:gap-[12px] xl:gap-[14px] ${className}`}
    >
      <UserAvatar
        profile={profile}
        className="h-[34px] w-[34px] sm:h-[42px] sm:w-[42px] xl:h-[46px] xl:w-[46px]"
        textClassName="text-[12px] sm:text-[13px]"
        alt="Profile"
      />

      <span className="shrink-0 text-[10px] font-[400] leading-none text-[#969AA8] sm:text-[11px] xl:text-[12px]">
        03:00 pm
      </span>

      <div className="flex min-h-[40px] max-w-[230px] items-center justify-center rounded-l-[22px] rounded-br-[22px] bg-[#0B203F] px-[16px] py-[10px] sm:max-w-[330px] sm:px-[24px] xl:h-[44px] xl:w-[366px] xl:max-w-none xl:rounded-br-[25px] xl:px-[26px] xl:py-0">
        <p className="text-[12px] font-semibold leading-[16px] text-white sm:text-[14px] sm:leading-[18px] xl:whitespace-nowrap xl:text-[16px] xl:leading-none">
          What is the best programming language?
        </p>
      </div>
    </div>
  );
};

const CoachBubble = ({ className = "" }) => {
  return (
    <div
      className={`min-h-[104px] w-full rounded-[16px] bg-white px-[20px] py-[20px] shadow-[0_10px_28px_rgba(11,32,63,0.04)] sm:min-h-[112px] sm:px-[26px] sm:py-[22px] xl:min-h-[120px] xl:w-[640px] xl:px-[32px] xl:py-[26px] ${className}`}
    >
      <p className="text-[13px] font-[400] leading-[19px] text-[#514C53] sm:text-[15px] sm:leading-[21px] xl:max-w-[575px] xl:text-[16px] xl:leading-[22px]">
        {coachMessage}
      </p>
    </div>
  );
};

const BookStamp = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-[10px] ${className}`}>
      <span className="text-[10px] font-[400] leading-none text-[#969AA8] sm:text-[11px] xl:text-[12px]">
        03:00 pm
      </span>

      <BookIcon />
    </div>
  );
};

const ChatInput = () => {
  return (
    <div className="fixed bottom-[16px] left-4 right-4 z-40 flex items-center gap-[10px] sm:bottom-[24px] lg:left-[280px] lg:right-[56px] xl:bottom-[50px]">
      <div className="mx-auto flex w-full max-w-[1048px] items-center gap-[10px] sm:gap-[12px]">
        <div className="flex h-[50px] min-w-0 flex-1 items-center rounded-full border border-[#D8D4D0] bg-white px-[18px] shadow-sm sm:h-[56px] sm:px-[22px] xl:h-[60px] xl:px-[26px]">
          <input
            type="text"
            placeholder="Ask me anything..."
            className="h-full min-w-0 flex-1 bg-transparent text-[13px] font-[400] text-[#0B203F] outline-none placeholder:text-[#A7A2AB] sm:text-[14px] xl:text-[15px]"
          />

          <div className="flex shrink-0 items-center gap-[10px] sm:gap-[12px]">
            <button type="button" aria-label="Voice input">
              <img
                src="/icons/mic.png"
                alt=""
                className={`h-[16px] w-[13px] object-contain opacity-70 sm:h-[18.33px] sm:w-[14.91px] ${iconFilter}`}
              />
            </button>

            <button type="button" aria-label="Attach image">
              <img
                src="/icons/image.png"
                alt=""
                className={`h-[16px] w-[16px] object-contain opacity-70 sm:h-[18.46px] sm:w-[18.45px] ${iconFilter}`}
              />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#0B203F] sm:h-[56px] sm:w-[56px] xl:h-[60px] xl:w-[60px]"
          aria-label="Send message"
        >
          <img
            src="/icons/send.png"
            alt=""
            className="h-[16px] w-[16px] object-contain sm:h-[18px] sm:w-[18px]"
          />
        </button>
      </div>
    </div>
  );
};

const NewChat = () => {
  return (
    <div
      className="flex min-h-[calc(100vh-274px)] w-full flex-col pb-[96px] sm:pb-[110px] xl:pb-[132px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <section className="hidden xl:relative xl:block xl:h-[704px] xl:w-full">
        <UserBubble className="absolute right-0 top-0" />

        <CoachBubble className="absolute left-0 top-[66px]" />

        <BookStamp className="absolute left-[690px] top-[150px]" />

        <UserBubble className="absolute right-0 top-[210px]" />

        <CoachBubble className="absolute left-0 top-[286px]" />

        <BookStamp className="absolute left-[690px] top-[360px]" />
      </section>

      <section className="space-y-[18px] xl:hidden">
        <UserBubble />

        <CoachBubble />

        <div className="flex justify-end pr-[8px] sm:pr-[20px]">
          <BookStamp />
        </div>

        <UserBubble />

        <CoachBubble />

        <div className="flex justify-end pr-[8px] sm:pr-[20px]">
          <BookStamp />
        </div>
      </section>

      <ChatInput />
    </div>
  );
};

export default NewChat;
