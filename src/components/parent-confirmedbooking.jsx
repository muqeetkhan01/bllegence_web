// src/components/parent-confirmedbooking.jsx
"use client";

import React from "react";

export default function ParentConfirmedBooking({
  onBack,
  onChangeTime,
  booking = {
    date: "23 Mar 2024",
    amount: "$40",
    startTime: "08:00 AM",
    endTime: "10:00 AM",
    meetingInfo: "No data for now",
  },
}) {
  return (
    <section className="w-full">
      <div className="mb-9 flex min-h-[58px] items-center rounded-[24px] border border-[#DCCFC3] px-4 py-3 sm:px-[28px] sm:py-[10px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
          Booking Details
        </h2>
      </div>

      <div className="rounded-[26px] bg-white px-6 py-7 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4 md:gap-x-8">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#A76B3C]">
              Date
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#19162F]">
              {booking.date}
            </p>
          </div>

          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#A76B3C]">
              Amount
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#19162F]">
              {booking.amount}
            </p>
          </div>

          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#A76B3C]">
              Start time
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#19162F]">
              {booking.startTime}
            </p>
          </div>

          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#A76B3C]">
              End time
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#19162F]">
              {booking.endTime}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="mb-3 text-[16px] font-[500] leading-[22px] text-[#19162F]">
          Meeting link and description
        </h3>

        <div className="min-h-[136px] rounded-[24px] border border-[#A76B3C] bg-transparent px-5 py-4">
          <p className="text-[16px] font-[400] leading-[22px] text-[#9B948D]">
            {booking.meetingInfo}
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-stretch justify-end gap-4 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-[56px] min-w-[230px] items-center justify-center rounded-full bg-[#E8D9CC] px-8 text-[18px] font-[600] text-[#A76B3C]"
        >
          Booking Confirmed
        </button>

        <button
          type="button"
          onClick={onChangeTime}
          className="inline-flex h-[56px] min-w-[230px] items-center justify-center rounded-full bg-[#A76B3C] px-8 text-[18px] font-[600] text-white"
        >
          Change Time
        </button>
      </div>
    </section>
  );
}