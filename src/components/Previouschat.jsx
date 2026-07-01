// src/components/Previouschat.jsx
"use client";

import React from "react";

const previousChats = [
  {
    id: 1,
    title: "How can I forget a bad memory?",
    description:
      "Forgetting a bad memory entirely may be challenging, as memories are complex and deeply ingrained in the brain. However, there are strategies you can use to cope with and reduce the impact of negative m...",
    time: "28 mins ago",
  },
  {
    id: 2,
    title:
      "Imagine a student going to school. She has purple hair and shoes. Also, his hat and clothes are yellow and h...",
    description:
      "I’ll try to create that. Here is the image I generated based on your description. I hope you like it. 😊",
    time: "3 days ago",
  },
];

const Previouschat = () => {
  return (
    <section
      className="w-[336px] h-[231px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <div className="grid w-full grid-cols-1 gap-[16px] sm:grid-cols-2 xl:w-[665px]">
        {previousChats.map((chat) => (
          <button
            key={chat.id}
            type="button"
            className="min-h-[224px] rounded-[30px] border border-[#D8CFC7] bg-transparent px-[24px] py-[31px] text-left transition hover:bg-white/20"
          >
            <h3 className="max-w-[270px] text-[16px] font-semibold leading-[21px] text-[#19162F]">
              {chat.title}
            </h3>

            <p className="mt-[14px] max-w-[280px] text-[15px] font-[400] leading-[22px] text-[#8E8992]">
              {chat.description}
            </p>

            <p className="mt-[18px] text-[13px] font-[400] leading-none text-[#A7A2AB]">
              {chat.time}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Previouschat;