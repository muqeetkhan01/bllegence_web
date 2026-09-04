"use client";

import React from "react";

const upcomingBookings = [
  {
    id: 1,
    title: "23 Jun 2025 | 09:00 AM to 10:00 AM",
    description:
      "Admin accept your request please pay the amount to confirm booking from you side as well.",
    type: "confirm",
    time: "2 Hours ago",
  },
  {
    id: 2,
    title: "23 Jun 2025 | 09:00 AM to 10:00 AM",
    description:
      "Admin accept your request please pay the amount to confirm booking from you side as well.",
    type: "confirmed",
    time: "2 Hours ago",
  },
];

export default function ParentUpcoming() {
  return (
    <section className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-2">
      {upcomingBookings.map((item) => (
        <article
          key={item.id}
          className="rounded-[24px] bg-white/75 px-6 py-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
        >
          <h3 className="text-[20px] font-[500] leading-[28px] text-[#0B203F]">
            {item.title}
          </h3>

          <p className="mt-3 max-w-[420px] text-[14px] leading-[20px] text-[#A8A2A9]">
            {item.description}
          </p>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {item.type === "confirm" ? (
                <button
                  type="button"
                  className="inline-flex h-[40px] min-w-[122px] items-center justify-center rounded-full bg-[#0B203F] px-5 text-[14px] font-[600] text-white"
                >
                  Confirm Booking
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="inline-flex h-[40px] min-w-[128px] items-center justify-center rounded-full bg-[#F6EADF] px-5 text-[14px] font-[600] text-[#0B203F]"
                  >
                    Booking Confirmed
                  </button>

                  <button
                    type="button"
                    className="inline-flex h-[40px] min-w-[105px] items-center justify-center rounded-full bg-[#0B203F] px-5 text-[14px] font-[600] text-white"
                  >
                    Change Time
                  </button>
                </>
              )}
            </div>

            <span className="shrink-0 text-[14px] text-[#A8A2A9]">
              {item.time}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}