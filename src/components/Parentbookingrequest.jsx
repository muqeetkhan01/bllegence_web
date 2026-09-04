// src/components/Parentbookingrequest.jsx
"use client";

import React from "react";
import Image from "next/image";

export default function Parentbookingrequest() {
  return (
    <>
      <div className="mb-6 flex min-h-[56px] items-center rounded-[24px] border border-[#D9D0C7] px-5 sm:px-[28px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          Request Sent
        </h2>
      </div>

      <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="relative h-[154px] w-[154px]">
          <Image
            src="/icons/request-check.png"
            alt="Request sent"
            fill
            className="object-contain"
          />
        </div>

        <div className="mt-14 max-w-[760px]">
          <p className="text-[22px] font-[400] leading-[34px] text-[#0B203F]">
            Your booking is pending. It will be confirmed as soon as the admin
            accepts your request and then you pay the amount and confirm booking
            from your side as well.
          </p>

          <p className="mt-6 text-[22px] font-semibold leading-[34px] text-[#0B203F]">
            Booking will be confirm when you done the payment.
          </p>
        </div>
      </section>
    </>
  );
}