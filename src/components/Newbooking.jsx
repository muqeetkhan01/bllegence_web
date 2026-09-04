// src/components/Newbooking.jsx
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";

const weekDays = ["S", "M", "T", "W", "T", "F", "S"];
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function buildCalendar(year, month) {
  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = Array.from({ length: firstDayIndex }, (_, index) => ({
    key: `empty-${index}`,
    value: null,
  }));

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      key: `day-${day}`,
      value: day,
    });
  }

  return cells;
}

export default function Newbooking({ onSuccess }) {
  const [currentMonth, setCurrentMonth] = useState(7);
  const [currentYear, setCurrentYear] = useState(2023);
  const [selectedDate, setSelectedDate] = useState(17);
  const [formData, setFormData] = useState({
    timeFrom: "",
    timeTo: "",
    description: "",
  });

  const calendarDays = useMemo(
    () => buildCalendar(currentYear, currentMonth),
    [currentMonth, currentYear]
  );

  const handleMonthChange = (direction) => {
    if (direction === "prev") {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear((prev) => prev - 1);
        return;
      }
      setCurrentMonth((prev) => prev - 1);
      return;
    }

    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
      return;
    }

    setCurrentMonth((prev) => prev + 1);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSuccess?.();
  };

  return (
    <>
      <div className="mb-[18px] flex min-h-[58px] items-center rounded-[24px] border border-[#D9D0C7] px-[18px] py-3 sm:px-[30px] sm:py-[10px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          NewBooking
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid w-full grid-cols-1 gap-y-8 xl:grid-cols-[507px_420px] xl:gap-x-[48px]"
      >
        <section className="rounded-[27px] bg-white px-[42px] pb-[34px] pt-[34px]">
          <h3 className="text-[18px] font-[500] leading-[28px] text-[#0B203F]">
            Select date
          </h3>

          <div className="mt-[14px] border-t border-[#E7DDD4] pt-[18px]">
            <div className="mb-[30px] flex items-center justify-between">
              <div className="flex items-center gap-[14px]">
                <span className="text-[18px] font-[400] leading-[28px] text-[#5C5761]">
                  {monthNames[currentMonth]} {currentYear}
                </span>

                <button
                  type="button"
                  className="flex h-[14px] w-[14px] items-center justify-center"
                >
                  <Image
                    src="/icons/arrow-down.png"
                    alt="Open month"
                    width={10}
                    height={10}
                    className="object-contain"
                  />
                </button>
              </div>

              <div className="flex items-center gap-[34px]">
                <button
                  type="button"
                  onClick={() => handleMonthChange("prev")}
                  className="flex h-[24px] w-[24px] items-center justify-center"
                >
                  <Image
                    src="/icons/arrow-left.png"
                    alt="Previous month"
                    width={18}
                    height={18}
                    className="object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => handleMonthChange("next")}
                  className="flex h-[24px] w-[24px] items-center justify-center"
                >
                  <Image
                    src="/icons/arrow-right.png"
                    alt="Next month"
                    width={18}
                    height={18}
                    className="object-contain"
                  />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-y-[24px] text-center">
              {weekDays.map((day, index) => (
                <div
                  key={`${day}-${index}`}
                  className="text-[18px] font-[400] leading-[28px] text-[#0B203F]"
                >
                  {day}
                </div>
              ))}

              {calendarDays.map((item) =>
                item.value ? (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelectedDate(item.value)}
                    className={`mx-auto flex h-[48px] w-[48px] items-center justify-center rounded-full text-[18px] font-[400] leading-none ${
                      item.value === selectedDate
                        ? "bg-[#0B203F] text-white"
                        : item.value === 5
                        ? "border border-[#0B203F] text-[#0B203F]"
                        : "text-[#0B203F]"
                    }`}
                  >
                    {item.value}
                  </button>
                ) : (
                  <div key={item.key} />
                )
              )}
            </div>
          </div>
        </section>

        <section className="pt-[2px]">
          <div>
            <label className="mb-[24px] block text-[16px] font-[500] leading-[24px] text-[#0B203F]">
              Select Time
            </label>

            <div className="space-y-[12px]">
              <div className="relative">
                <input
                  type="text"
                  name="timeFrom"
                  value={formData.timeFrom}
                  onChange={handleChange}
                  placeholder="Time From"
                  className="h-[48px] w-full rounded-full bg-white px-[30px] pr-[52px] text-[16px] font-[400] text-[#0B203F] outline-none placeholder:text-[#B6B1AC]"
                />
                <div className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2">
                  <Image
                    src="/icons/newclock.png"
                    alt="Clock"
                    width={22}
                    height={22}
                    className="object-contain opacity-40"
                  />
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  name="timeTo"
                  value={formData.timeTo}
                  onChange={handleChange}
                  placeholder="Time To"
                  className="h-[48px] w-full rounded-full bg-white px-[30px] pr-[52px] text-[16px] font-[400] text-[#0B203F] outline-none placeholder:text-[#B6B1AC]"
                />
                <div className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2">
                  <Image
                    src="/icons/newclock.png"
                    alt="Clock"
                    width={22}
                    height={22}
                    className="object-contain opacity-40"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-[20px]">
            <label className="mb-[10px] block text-[16px] font-[500] leading-[24px] text-[#0B203F]">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write here ..."
              rows={8}
              className="min-h-[198px] w-full resize-none rounded-[26px] bg-white px-[26px] py-[22px] text-[16px] font-[400] text-[#0B203F] outline-none placeholder:text-[#AAA4A0]"
            />
          </div>

          <button
            type="submit"
            className="mt-[36px] inline-flex h-[56px] min-w-[220px] items-center justify-center rounded-full bg-[#0B203F] px-[26px] text-[16px] font-[600] text-white"
          >
            Send Booking Request
          </button>
        </section>
      </form>
    </>
  );
}