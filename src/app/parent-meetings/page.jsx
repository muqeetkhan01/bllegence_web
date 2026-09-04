// src/app/meeting/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import Newbooking from "@/components/Newbooking";
import Parentbookingrequest from "@/components/Parentbookingrequest";
import ParentConfirmedBooking from "@/components/parent-confirmedbooking";
import ParentChangeDate from "@/components/parentchangedate";
import ParentRequestSent from "@/components/parent-requestsent";
import ParentConfirmBooking from "@/components/parent-confirm-Booking";
import { useLearningData } from "@/lib/useLearningData";

const showUpcomingData = true;
const showPreviousData = true;

const meetingData = {
  upcoming: [
    {
      id: 1,
      date: "23 Jun 2025 | 09:00 AM to 10:00 AM",
      description:
        "Admin accept your request please pay the amount to confirm booking from you side as well.",
      timeAgo: "2 Hours ago",
      status: "pending",
      details: {
        date: "23 Mar 2024",
        amount: "$40",
        startTime: "08:00 AM",
        endTime: "10:00 AM",
      },
    },
    {
      id: 2,
      date: "23 Jun 2025 | 09:00 AM to 10:00 AM",
      description:
        "Admin accept your request please pay the amount to confirm booking from you side as well.",
      timeAgo: "2 Hours ago",
      status: "confirmed",
      details: {
        date: "23 Mar 2024",
        amount: "$40",
        startTime: "08:00 AM",
        endTime: "10:00 AM",
        meetingInfo: "No data for now",
      },
    },
    {
      id: 3,
      date: "23 Jun 2025 | 09:00 AM to 10:00 AM",
      timeAgo: "2 Hours ago",
      status: "request-sent",
      details: {
        date: "23 Mar 2024",
        amount: "$40",
        startTime: "08:00 AM",
        endTime: "10:00 AM",
      },
    },
  ],
  previous: [
    { id: 1, date: "23 Jun 2025 | 09:00 AM to 10:00 AM" },
    { id: 2, date: "23 Jun 2025 | 09:00 AM to 10:00 AM" },
    { id: 3, date: "23 Jun 2025 | 09:00 AM to 10:00 AM" },
    { id: 4, date: "23 Jun 2025 | 09:00 AM to 10:00 AM" },
  ],
};

function UpcomingCards({
  items,
  onOpenConfirmedBooking,
  onOpenRequestSentBooking,
  onOpenConfirmBooking,
}) {
  return (
    <section className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-[22px]">
      {items.map((item) => {
        const isConfirmed = item.status === "confirmed";
        const isRequestSent = item.status === "request-sent";

        return (
          <div
            key={item.id}
            onClick={
              isConfirmed
                ? () => onOpenConfirmedBooking(item)
                : isRequestSent
                ? () => onOpenRequestSentBooking(item)
                : undefined
            }
            className={`min-h-[144px] rounded-[26px] bg-white px-6 pb-5 pt-5 ${
              isConfirmed || isRequestSent ? "cursor-pointer" : ""
            }`}
          >
            <h3 className="text-[18px] font-[500] leading-[28px] text-[#2A2738]">
              {item.date}
            </h3>

            {item.description ? (
              <p className="mt-3 max-w-[360px] text-[14px] font-[400] leading-[16px] text-[#A7A19B]">
                {item.description}
              </p>
            ) : null}

            <div
              className={`flex flex-wrap items-end justify-between gap-3 ${
                item.description ? "mt-5" : "mt-7"
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                {item.status === "pending" && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenConfirmBooking(item);
                    }}
                    className="inline-flex h-[40px] min-w-[142px] items-center justify-center rounded-full bg-[#A76B3C] px-5 text-[14px] font-[500] text-white"
                  >
                    Confirm Booking
                  </button>
                )}

                {item.status === "confirmed" && (
                  <>
                    <div className="inline-flex h-[40px] min-w-[122px] items-center justify-center rounded-full bg-[#F3E5D9] px-5 text-[14px] font-[500] text-[#A76B3C]">
                      Booking Confirmed
                    </div>

                    <div className="inline-flex h-[40px] min-w-[137px] items-center justify-center rounded-full bg-[#A76B3C] px-5 text-[14px] font-[500] text-white">
                      Change Time
                    </div>
                  </>
                )}

                {item.status === "request-sent" && (
                  <div className="inline-flex h-[40px] min-w-[118px] items-center justify-center rounded-full bg-[#E8D9CC] px-5 text-[14px] font-[500] text-[#A76B3C]">
                    Request Sent
                  </div>
                )}
              </div>

              <span className="whitespace-nowrap text-[14px] font-[400] leading-[16px] text-[#A7A19B]">
                {item.timeAgo}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}

function PreviousCards({ items }) {
  return (
    <section className="grid grid-cols-1 gap-x-5 gap-y-4 lg:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex min-h-[66px] items-center rounded-[26px] bg-white px-6"
        >
          <p className="text-[18px] font-[500] leading-[28px] text-[#A76B3C]">
            {item.date}
          </p>
        </div>
      ))}
    </section>
  );
}

function EmptyState({ onCreateBooking }) {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 pb-10 text-center">
      <h3 className="text-[34px] font-[500] leading-none text-[#D3CBC2] sm:text-[46px] md:text-[56px]">
        No New Booking!
      </h3>

      <button
        type="button"
        onClick={onCreateBooking}
        className="mt-10 inline-flex h-[56px] min-w-[260px] items-center justify-center rounded-full bg-[#A76B3C] px-10 text-[18px] font-[600] text-white sm:min-w-[332px]"
      >
        Create New Booking
      </button>
    </section>
  );
}

function MeetingHome({
  activeTab,
  setActiveTab,
  onCreateBooking,
  onOpenConfirmedBooking,
  onOpenRequestSentBooking,
  onOpenConfirmBooking,
}) {
  const hasUpcomingData = showUpcomingData && meetingData.upcoming.length > 0;
  const hasPreviousData = showPreviousData && meetingData.previous.length > 0;

  return (
    <>
   <div className="mb-9 flex flex-col gap-4 rounded-[24px] border border-[#DCCFC3] bg-transparent px-4 py-3 sm:px-[28px] sm:py-[10px]">
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
      Teacher Meeting Bookings
    </h2>

    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-full border border-[#D9D0C7] bg-[#F7F2ED] p-[3px]">
        <button
          type="button"
          onClick={() => setActiveTab("upcoming")}
          className={`inline-flex h-[34px] min-w-[98px] items-center justify-center rounded-full px-4 text-[14px] font-[500] transition ${
            activeTab === "upcoming"
              ? "bg-[#A76B3C] text-white"
              : "bg-transparent text-[#19162F]"
          }`}
        >
          Upcoming
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("previous")}
          className={`inline-flex h-[34px] min-w-[88px] items-center justify-center rounded-full px-4 text-[14px] font-[500] transition ${
            activeTab === "previous"
              ? "bg-[#A76B3C] text-white"
              : "bg-transparent text-[#19162F]"
          }`}
        >
          Previous
        </button>
      </div>

 
    </div>
    
  </div>
  
</div>
  <div className="mb-6 flex justify-end">
  <button
    type="button"
    onClick={onCreateBooking}
    className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#A76B3C] px-7 text-[15px] font-[600] text-white transition hover:bg-[#91592f]"
  >
    Create Booking
  </button>
</div>

      {activeTab === "upcoming" ? (
        hasUpcomingData ? (
          <UpcomingCards
            items={meetingData.upcoming}
            onOpenConfirmedBooking={onOpenConfirmedBooking}
            onOpenRequestSentBooking={onOpenRequestSentBooking}
            onOpenConfirmBooking={onOpenConfirmBooking}
          />
        ) : (
          <EmptyState onCreateBooking={onCreateBooking} />
        )
      ) : hasPreviousData ? (
        <PreviousCards items={meetingData.previous} />
      ) : (
        <EmptyState onCreateBooking={onCreateBooking} />
      )}
    </>
  );
}

export default function Page() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [view, setView] = useState("home");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const learning = useLearningData();

  const handleOpenConfirmedBooking = (item) => {
    setSelectedBooking(item.details || null);
    setView("confirmed-booking");
  };

  const handleOpenRequestSentBooking = (item) => {
    setSelectedBooking(item.details || null);
    setView("request-sent-booking");
  };

  const handleOpenConfirmBooking = (item) => {
    setSelectedBooking(item.details || null);
    setView("confirm-booking");
  };

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#7C6A9A] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>
            <h1 className="text-[22px] font-[600] leading-[30px] text-[#A46532] sm:text-[24px]">
              {learning.gradeLabel || "Student"}
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <NotificationDropdown />
            <Profilebutton />
          </div>
        </header>

        {view === "home" && (
          <MeetingHome
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onCreateBooking={() => setView("new-booking")}
            onOpenConfirmedBooking={handleOpenConfirmedBooking}
            onOpenRequestSentBooking={handleOpenRequestSentBooking}
            onOpenConfirmBooking={handleOpenConfirmBooking}
          />
        )}

        {view === "confirm-booking" && (
          <ParentConfirmBooking
            onBack={() => setView("home")}
            onConfirm={() => setView("confirmed-booking")}
          />
        )}

        {view === "confirmed-booking" && (
          <ParentConfirmedBooking
            booking={selectedBooking}
            onBack={() => setView("home")}
            onChangeTime={() => setView("change-date")}
          />
        )}

        {view === "request-sent-booking" && (
          <ParentRequestSent
            booking={selectedBooking}
            onBack={() => setView("home")}
          />
        )}

        {view === "change-date" && (
          <ParentChangeDate onSubmit={() => setView("request-sent")} />
        )}

        {view === "new-booking" && (
          <Newbooking onSuccess={() => setView("request-sent")} />
        )}

        {view === "request-sent" && <Parentbookingrequest />}
      </section>
    </main>
  );
}
