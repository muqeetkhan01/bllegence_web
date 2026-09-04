// src/components/parent-requestsent.jsx
"use client";

import React from "react";

export default function ParentRequestSent({
  booking = {
    date: "23 Mar 2024",
    amount: "$40",
    startTime: "08:00 AM",
    endTime: "10:00 AM",
  },
  onBack,
  showSimpleMessage = true,
}) {
  return (
    <section className="w-full">
      <div className="mb-9 flex min-h-[58px] items-center rounded-[24px] border border-[#DCCFC3] px-4 py-3 sm:px-[28px] sm:py-[10px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          Booking Details
        </h2>
      </div>

      <div className="rounded-[26px] bg-white px-6 py-7 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-4 md:gap-x-8">
          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
              Date
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#0B203F]">
              {booking.date}
            </p>
          </div>

          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
              Amount
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#0B203F]">
              {booking.amount}
            </p>
          </div>

          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
              Start time
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#0B203F]">
              {booking.startTime}
            </p>
          </div>

          <div>
            <p className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
              End time
            </p>
            <p className="mt-1 text-[22px] font-[500] leading-[30px] text-[#0B203F]">
              {booking.endTime}
            </p>
          </div>
        </div>
      </div>

      {showSimpleMessage ? (
        <div className="mx-auto mt-[120px] max-w-[720px] text-center">
          <p className="text-[21px] font-[400] leading-[34px] text-[#A9A19A]">
            Teacher accept your request please pay the amount to confirm booking
            from you side as well.
          </p>
        </div>
      ) : (
        <div className="mx-auto mt-[92px] max-w-[760px] text-center">
          <p className="text-[22px] font-[400] leading-[34px] text-[#23212D]">
            Your booking is pending. It will be confirmed as soon as the teacher
            accepts your request and then you pay the amount and confirm booking
            from your side as well.
          </p>

          <p className="mt-6 text-[22px] font-semibold leading-[34px] text-[#23212D]">
            Booking will be confirm when you done the payment.
          </p>

          <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <button
              type="button"
              className="inline-flex h-[56px] min-w-[230px] items-center justify-center rounded-full bg-[#E8D9CC] px-8 text-[18px] font-[600] text-[#0B203F]"
            >
              Request Sent
            </button>

            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-[56px] min-w-[230px] items-center justify-center rounded-full border border-[#0B203F] bg-transparent px-8 text-[18px] font-[600] text-[#0B203F]"
            >
              Cancel request
            </button>
          </div>
        </div>
      )}
    </section>
  );
}