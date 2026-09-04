// src/components/newevent.jsx
"use client";

import React, { useState } from "react";

function FieldLabel({ children }) {
  return (
    <label className="mb-[12px] block text-[14px] font-[500] leading-none text-[#0B203F]">
      {children}
    </label>
  );
}

function RoundedInput({ placeholder, type = "text" }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="h-[52px] w-full rounded-full bg-white px-[28px] text-[14px] font-[400] text-[#0B203F] placeholder:text-[#A6A1A8] outline-none"
    />
  );
}

function RoundedSelect({ defaultValue, options }) {
  return (
    <div className="relative">
      <select
        defaultValue={defaultValue}
        className="h-[52px] w-full appearance-none rounded-full bg-white px-[28px] pr-[58px] text-[14px] font-[400] text-[#A6A1A8] outline-none"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>

      <img
        src="/icons/arrow-down.png"
        alt="dropdown"
        className="pointer-events-none absolute right-[24px] top-1/2 h-[18px] w-[18px] -translate-y-1/2 object-contain"
      />
    </div>
  );
}

function BasicForm({ onSave }) {
  return (
    <section className="w-full">
      <div className="w-full rounded-[25px] border border-[#D8D1CA] bg-transparent px-[30px] py-[15px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          Add New Event
        </h2>
      </div>

      <div className="mt-[44px] max-w-[910px]">
        <div className="grid grid-cols-1 gap-x-[24px] gap-y-[18px] md:grid-cols-2">
          <div>
            <FieldLabel>Category</FieldLabel>
            <RoundedSelect defaultValue="News" options={["News", "Event"]} />
          </div>

          <div>
            <FieldLabel>Heading</FieldLabel>
            <RoundedInput placeholder="Write here" />
          </div>
        </div>

        <div className="mt-[20px]">
          <FieldLabel>Description</FieldLabel>
          <textarea
            placeholder="Enter description here"
            className="h-[192px] w-full resize-none rounded-[24px] bg-white px-[28px] py-[18px] text-[14px] font-[400] text-[#0B203F] placeholder:text-[#A6A1A8] outline-none"
          />
        </div>

        <button
          type="button"
          onClick={onSave}
          className="mt-[32px] flex h-[50px] w-[200px] items-center justify-center rounded-full bg-[#0B203F] text-[17px] font-[600] leading-none text-white"
        >
          Save
        </button>
      </div>
    </section>
  );
}

function DetailedForm() {
  return (
    <section className="w-full">
      <div className="w-full rounded-[25px] border border-[#D8D1CA] bg-transparent px-[30px] py-[15px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          Add New Event
        </h2>
      </div>

      <div className="mt-[42px] max-w-[920px]">
        <div className="grid grid-cols-1 gap-x-[20px] gap-y-[22px] md:grid-cols-2">
          <div>
            <FieldLabel>Category</FieldLabel>
            <RoundedSelect defaultValue="Event" options={["Event", "News"]} />
          </div>

          <div>
            <FieldLabel>Heading</FieldLabel>
            <RoundedInput placeholder="Write here" />
          </div>

          <div>
            <FieldLabel>Date</FieldLabel>
            <RoundedInput placeholder="Write here" />
          </div>

          <div>
            <FieldLabel>Time</FieldLabel>
            <RoundedInput placeholder="Write here" />
          </div>

          <div>
            <FieldLabel>Location</FieldLabel>
            <RoundedInput placeholder="Write here" />
          </div>

          <div>
            <FieldLabel>Type</FieldLabel>
            <RoundedInput placeholder="Write here" />
          </div>

          <div className="md:col-span-1">
            <FieldLabel>Grade</FieldLabel>
            <RoundedInput placeholder="Write here" />
          </div>
        </div>

        <div className="mt-[24px]">
          <FieldLabel>Description</FieldLabel>
          <textarea
            placeholder="Enter description here"
            className="h-[204px] w-full resize-none rounded-[24px] bg-white px-[28px] py-[18px] text-[14px] font-[400] text-[#0B203F] placeholder:text-[#A6A1A8] outline-none"
          />
        </div>

        <div className="mt-[26px]">
          <label className="flex h-[160px] w-full max-w-[390px] cursor-pointer flex-col items-center justify-center rounded-[18px] border border-dashed border-[#0B203F] bg-transparent">
            <input type="file" className="hidden" />
            <img
              src="/icons/upload.png"
              alt="upload"
              className="h-[34px] w-[34px] object-contain"
            />
            <span className="mt-[10px] text-[14px] font-[400] text-[#9C959D]">
              Upload Image
            </span>
          </label>
        </div>

     
        <button
          type="button"
          className="mt-[32px] flex h-[50px] w-[200px] items-center justify-center rounded-full bg-[#0B203F] text-[17px] font-[600] leading-none text-white"
        >
          Save
        </button>
      </div>
    </section>
  );
}

export default function NewEvent() {
  const [showDetailedForm, setShowDetailedForm] = useState(false);

  if (showDetailedForm) {
    return <DetailedForm />;
  }

  return <BasicForm onSave={() => setShowDetailedForm(true)} />;
}