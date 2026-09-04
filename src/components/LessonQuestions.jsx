// src/components/LessonQuestions.jsx
"use client";

import React, { useState } from "react";

const initialMessages = [
  {
    id: 1,
    sender: "You",
    time: "20 mins ago",
    avatar: "/avatar.png",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    type: "student",
  },
  {
    id: 2,
    sender: "Teacher Name",
    time: "20 mins ago",
    avatar: "/avatar.png",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966.",
    type: "teacher",
  },
  {
    id: 3,
    sender: "You",
    time: "20 mins ago",
    avatar: "/avatar.png",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    type: "student",
  },
];

const LessonQuestions = () => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  const handleSend = () => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) {
      return;
    }

    setMessages((prevMessages) => [
      {
        id: Date.now(),
        sender: "You",
        time: "Just now",
        avatar: "/avatar.png",
        message: trimmedQuestion,
        type: "student",
      },
      ...prevMessages,
    ]);

    setQuestion("");
  };

  return (
    <div className="w-full">
      <textarea
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        placeholder="Only your teacher can view this message."
        className="h-[190px] w-full resize-none rounded-[16px] border border-[#0B203F] bg-[#FFF1E4] px-[20px] py-[20px] text-[14px] font-[400] leading-[22px] text-[#0B203F] outline-none placeholder:text-[#A7A2AB] sm:h-[228px] sm:px-[28px] sm:py-[24px]"
      />

      <button
        type="button"
        onClick={handleSend}
        className="mt-[24px] h-[32px] min-w-[116px] rounded-full bg-[#0B203F] px-[34px] text-[13px] font-[600] leading-none text-white"
      >
        Send
      </button>

      <div className="mt-[28px] space-y-[14px]">
        {messages.map((message, index) => (
          <React.Fragment key={message.id}>
            <div
              className={`rounded-[16px] px-[22px] py-[20px] shadow-sm ${
                message.type === "teacher"
                  ? "ml-auto w-full border border-[#0B203F] bg-transparent sm:w-[calc(100%-54px)]"
                  : "w-full bg-white"
              }`}
            >
              <div className="flex items-start gap-[12px]">
                <img
                  src={message.avatar}
                  alt=""
                  className="h-[34px] w-[34px] shrink-0 rounded-full object-cover"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col">
                    <h3 className="text-[16px] font-semibold leading-none text-[#0B203F]">
                      {message.sender}
                    </h3>

                    <p className="mt-[7px] text-[12px] font-[400] leading-none text-[#0B203F]">
                      {message.time}
                    </p>
                  </div>

                  <p className="mt-[18px] text-[13px] font-[400] leading-[18px] text-[#A7A2AB]">
                    {message.message}
                  </p>
                </div>
              </div>
            </div>

            {message.type === "teacher" && index !== messages.length - 1 && (
              <div className="h-px w-full border-t border-dashed border-[#D8CFC7]" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default LessonQuestions;