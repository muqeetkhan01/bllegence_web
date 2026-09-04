// src/components/parentchangedate.jsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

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

const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

function generateTimeOptions() {
  const options = [];

  for (let hour = 0; hour < 24; hour += 1) {
    for (let minute = 0; minute < 60; minute += 30) {
      const period = hour >= 12 ? "PM" : "AM";
      const displayHour = hour % 12 === 0 ? 12 : hour % 12;
      const displayMinute = String(minute).padStart(2, "0");
      options.push(
        `${displayHour.toString().padStart(2, "0")}:${displayMinute} ${period}`
      );
    }
  }

  return options;
}

function buildCalendarDays(currentDate) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];

  for (let i = 0; i < firstDayOfMonth; i += 1) days.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) days.push(day);

  return days;
}

function buildMonthOptions() {
  const options = [];

  for (let year = 2020; year <= 2035; year += 1) {
    for (let month = 0; month < 12; month += 1) {
      options.push({
        value: `${year}-${String(month + 1).padStart(2, "0")}`,
        label: `${monthNames[month]} ${year}`,
        year,
        month,
      });
    }
  }

  return options;
}

function useOutsideClick(ref, handler) {
  useEffect(() => {
    function listener(event) {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler();
    }

    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

function CustomDropdown({
  value,
  placeholder,
  options,
  onChange,
  widthClass = "w-full",
  menuWidthClass = "w-full",
  heightClass = "h-[48px]",
  roundedClass = "rounded-full",
  textClass = "text-[16px] text-[#0B203F]",
  placeholderClass = "text-[#AAA4A0]",
  icon,
  isMonth = false,
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useOutsideClick(dropdownRef, () => setOpen(false));

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div ref={dropdownRef} className={`relative ${widthClass}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex ${heightClass} w-full items-center justify-between bg-white px-[18px] ${roundedClass} ${textClass}`}
      >
        <span className={selectedOption ? textClass : `${textClass} ${placeholderClass}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        {icon ? (
          <img src={icon} alt="" className="h-[18px] w-[18px] object-contain" />
        ) : (
          <span className="text-[14px] text-[#8E8883]">▾</span>
        )}
      </button>

      {open && (
        <div
          className={`absolute left-0 top-[calc(100%+8px)] z-50 overflow-hidden border border-[#E3D6CA] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] ${menuWidthClass} ${
            isMonth ? "max-h-[220px] rounded-[16px]" : "max-h-[180px] rounded-[20px]"
          }`}
        >
          <div className="max-h-[inherit] overflow-y-auto py-2">
            {options.map((option) => {
              const isSelected = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center px-4 text-left ${
                    isMonth ? "h-[38px] text-[15px]" : "h-[40px] text-[15px]"
                  } ${
                    isSelected
                      ? "bg-[#F4E5D8] text-[#0B203F]"
                      : "text-[#0B203F] hover:bg-[#FAF5F0]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ParentChangeDate({
  onSubmit,
  leftArrowIcon = "/icons/arrow-left.png",
  rightArrowIcon = "/icons/arrow-right.png",
  dropdownIcon = "/icons/arrow-down.png",
  clockIcon = "/icons/newclock.png",
}) {
  const initialDate = new Date(2023, 7, 17);
  const monthOptions = useMemo(() => buildMonthOptions(), []);
  const timeOptions = useMemo(
    () =>
      generateTimeOptions().map((time) => ({
        value: time,
        label: time,
      })),
    []
  );

  const [currentMonth, setCurrentMonth] = useState(new Date(2023, 7, 1));
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [timeFrom, setTimeFrom] = useState("");
  const [timeTo, setTimeTo] = useState("");
  const [description, setDescription] = useState("");

  const calendarDays = useMemo(
    () => buildCalendarDays(currentMonth),
    [currentMonth]
  );

  const selectedMonthValue = `${currentMonth.getFullYear()}-${String(
    currentMonth.getMonth() + 1
  ).padStart(2, "0")}`;

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const handleMonthChange = (value) => {
    const selected = monthOptions.find((option) => option.value === value);
    if (!selected) return;
    setCurrentMonth(new Date(selected.year, selected.month, 1));
  };

  const handleDateSelect = (day) => {
    setSelectedDate(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    );
  };

  const handleSubmit = () => {
    onSubmit?.({
      date: selectedDate,
      timeFrom,
      timeTo,
      description,
    });
  };

  return (
    <section className="w-full">
      <div className="mb-[18px] flex min-h-[58px] items-center rounded-[24px] border border-[#DCCFC3] px-4 py-3 sm:px-[28px] sm:py-[10px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          Change Time
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-y-8 xl:grid-cols-[510px_420px] xl:gap-x-12">
        <div className="rounded-[26px] bg-white px-[28px] pb-[28px] pt-[30px]">
          <h3 className="text-[18px] font-[500] leading-[28px] text-[#0B203F]">
            Select date
          </h3>

          <div className="mt-[14px] border-t border-[#E7DED5] pt-[18px]">
            <div className="flex items-center justify-between gap-4">
              <CustomDropdown
                value={selectedMonthValue}
                placeholder="Select month"
                options={monthOptions}
                onChange={handleMonthChange}
                widthClass="w-[190px]"
                menuWidthClass="w-[190px]"
                heightClass="h-[34px]"
                roundedClass="rounded-[10px]"
                textClass="text-[18px] text-[#5B5765]"
                icon={dropdownIcon}
                isMonth
              />

              <div className="flex items-center gap-[22px]">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="flex h-[28px] w-[28px] items-center justify-center"
                >
                  <img
                    src={leftArrowIcon}
                    alt="Previous month"
                    className="h-[20px] w-[20px] object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="flex h-[28px] w-[28px] items-center justify-center"
                >
                  <img
                    src={rightArrowIcon}
                    alt="Next month"
                    className="h-[20px] w-[20px] object-contain"
                  />
                </button>
              </div>
            </div>

            <div className="mt-[28px] grid grid-cols-7 text-center text-[18px] font-[400] leading-[28px] text-[#0B203F]">
              {weekDays.map((day, index) => (
                <span key={`${day}-${index}`}>{day}</span>
              ))}
            </div>

            <div className="mt-[18px] grid grid-cols-7 gap-y-[18px] text-center text-[18px] font-[400] leading-[48px] text-[#0B203F]">
              {calendarDays.map((day, index) => {
                if (!day) return <span key={`empty-${index}`} />;

                const isSelected =
                  selectedDate.getFullYear() === currentMonth.getFullYear() &&
                  selectedDate.getMonth() === currentMonth.getMonth() &&
                  selectedDate.getDate() === day;

                const isOutlined =
                  currentMonth.getFullYear() === 2023 &&
                  currentMonth.getMonth() === 7 &&
                  day === 5;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => handleDateSelect(day)}
                    className={`mx-auto flex h-[48px] w-[48px] items-center justify-center rounded-full ${
                      isSelected
                        ? "bg-[#0B203F] text-white"
                        : isOutlined
                        ? "border border-[#0B203F] text-[#0B203F]"
                        : "text-[#0B203F]"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-[4px]">
          <h3 className="text-[16px] font-[500] leading-[24px] text-[#0B203F]">
            Select Time
          </h3>

          <div className="mt-[24px] space-y-[12px]">
            <CustomDropdown
              value={timeFrom}
              placeholder="Time From"
              options={timeOptions}
              onChange={setTimeFrom}
              widthClass="w-full"
              menuWidthClass="w-full"
              heightClass="h-[40px]"
              roundedClass="rounded-full"
              textClass="text-[16px] text-[#0B203F]"
              icon={clockIcon}
            />

            <CustomDropdown
              value={timeTo}
              placeholder="Time To"
              options={timeOptions}
              onChange={setTimeTo}
              widthClass="w-full"
              menuWidthClass="w-full"
              heightClass="h-[40px]"
              roundedClass="rounded-full"
              textClass="text-[16px] text-[#0B203F]"
              icon={clockIcon}
            />
          </div>

          <div className="mt-[22px]">
            <h3 className="text-[16px] font-[500] leading-[24px] text-[#0B203F]">
              Description
            </h3>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write here ..."
              className="mt-[10px] min-h-[198px] w-full resize-none rounded-[26px] bg-white px-[24px] py-[22px] text-[16px] font-[400] leading-[24px] text-[#0B203F] outline-none placeholder:text-[#AAA4A0]"
            />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="mt-[36px] inline-flex h-[56px] min-w-[244px] items-center justify-center rounded-full bg-[#0B203F] px-[26px] text-[18px] font-[600] text-white"
          >
            Send Booking Request
          </button>
        </div>
      </div>
    </section>
  );
}