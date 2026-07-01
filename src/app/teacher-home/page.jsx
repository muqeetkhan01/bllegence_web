// src/app/teacher-home/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import NewEvent from "@/components/newevent";

const upcomingEvents = [
  {
    title: "School Event Name",
    date: "Jun 14 · 3:00 PM",
    type: "Type",
    location: "Inside School",
    grade: "1,2 3",
    image: "/event.png",
  },
  {
    title: "School Event Name",
    date: "Jun 14 · 3:00 PM",
    type: "Type",
    location: "Inside School",
    grade: "1,2 3",
    image: "/event.png",
  },
];

const newsItems = [
  {
    title: "New Curriculum Update Released",
    time: "2 Hours ago",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
  {
    title: "New Curriculum Update Released",
    time: "2 Hours ago",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
];

function EventCard({ item }) {
  return (
    <div className="w-full overflow-hidden rounded-[18px] bg-white shadow-[0_2px_10px_rgba(35,29,65,0.03)]">
      <img
        src={item.image}
        alt={item.title}
        className="h-[155px] w-full object-cover"
      />

      <div className="px-[22px] pb-[16px] pt-[12px]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-[15px] font-[500] leading-[20px] text-[#231D41]">
              {item.title}
            </h3>

            <div className="mt-[8px] flex items-center gap-[5px] text-[12px] font-[400] leading-none text-[#B8B2BA]">
              <img
                src="/icons/calender.png"
                alt="calendar"
                className="h-[12px] w-[12px] shrink-0 object-contain opacity-80"
              />
              <span>{item.date}</span>
            </div>
          </div>

          <span className="mt-[6px] inline-flex h-[24px] min-w-[68px] items-center justify-center rounded-full bg-[#FAF5EC] px-[16px] text-[12px] font-[400] leading-none text-[#C8A27A]">
            {item.type}
          </span>
        </div>

        <div className="mt-[10px] flex items-center justify-between gap-4">
          <p className="text-[12px] font-[400] leading-none text-[#B8B2BA]">
            Location:{" "}
            <span className="font-[600] text-[#A76B3C]">{item.location}</span>
          </p>

          <p className="shrink-0 text-[12px] font-[400] leading-none text-[#B8B2BA]">
            Grade:
            <span className="ml-[2px] font-[600] text-[#A76B3C]">
              {item.grade}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function NewsCard({ item }) {
  return (
    <div className="w-full rounded-[14px] bg-white px-[24px] py-[20px] shadow-[0_2px_10px_rgba(35,29,65,0.03)]">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-[14px] font-semibold leading-none text-[#A76B3C]">
          {item.title}
        </h3>

        <span className="shrink-0 text-[13px] font-[400] leading-none text-[#231D41]">
          {item.time}
        </span>
      </div>

      <p className="mt-[14px] max-w-[360px] text-[13px] font-[400] leading-[20px] text-[#8D8790]">
        {item.description}
      </p>
    </div>
  );
}

export default function Page() {
  const [showNewEvent, setShowNewEvent] = useState(false);

  return (
    <div
      className="min-h-screen bg-[#F8F0EA]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <div className="min-h-screen lg:ml-[280px]">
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

          <div className="w-full lg:max-w-[50%]">
            {showNewEvent ? (
              <NewEvent />
            ) : (
              <>
                <section>
                  <h2 className="text-[22px] font-semibold leading-none text-[#231D41]">
                    Upcoming Events
                  </h2>

                  <div className="mt-[24px] grid grid-cols-1 gap-[16px] xl:grid-cols-2 xl:gap-[20px]">
                    {upcomingEvents.map((item, index) => (
                      <EventCard key={index} item={item} />
                    ))}
                  </div>
                </section>

                <section className="mt-[48px]">
                  <h2 className="text-[24px] font-[800] uppercase leading-none text-[#231D41]">
                    Daily News
                  </h2>

                  <div className="mt-[22px] grid grid-cols-1 gap-[18px] xl:grid-cols-2 xl:gap-[20px]">
                    {newsItems.map((item, index) => (
                      <NewsCard key={index} item={item} />
                    ))}
                  </div>
                </section>

                <div className="mt-[56px]">
                  <button
                    type="button"
                    onClick={() => setShowNewEvent(true)}
                    className="flex h-[50px] w-[300px] max-w-full items-center justify-center rounded-full bg-[#A76B3C] text-[17px] font-[500] leading-none text-white"
                  >
                    Add New Event/News
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}