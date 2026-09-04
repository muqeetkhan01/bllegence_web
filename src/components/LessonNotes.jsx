// src/components/LessonNotes.jsx
"use client";

import React, { useState } from "react";

const initialNotes = [
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966. Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
];

const LessonNotes = () => {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState(initialNotes);

  const handleSaveNote = () => {
    const trimmedNote = note.trim();

    if (!trimmedNote) {
      return;
    }

    setNotes((prevNotes) => [trimmedNote, ...prevNotes]);
    setNote("");
  };

  const handleDeleteNote = (indexToDelete) => {
    setNotes((prevNotes) =>
      prevNotes.filter((_, index) => index !== indexToDelete)
    );
  };

  return (
    <div className="grid w-full grid-cols-1 gap-[20px] xl:grid-cols-2">
      <section className="w-full">
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Write your personal note here... only you can see this notes"
          className="h-[190px] w-full resize-none rounded-[16px] border border-[#0B203F] bg-[#FFF1E4] px-[20px] py-[20px] text-[15px] font-[400] leading-[22px] text-[#0B203F] outline-none placeholder:text-[#A7A2AB] sm:h-[228px] sm:px-[28px] sm:py-[24px] sm:text-[17px] sm:leading-[24px]"
        />

        <button
          type="button"
          onClick={handleSaveNote}
          className="mt-[18px] h-[32px] min-w-[116px] rounded-full bg-[#0B203F] px-[28px] text-[13px] font-[600] leading-none text-white sm:mt-[24px]"
        >
          Save Note
        </button>
      </section>

      <section className="w-full space-y-[12px]">
        {notes.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex min-h-[108px] items-start justify-between gap-[16px] rounded-[16px] bg-white px-[20px] py-[18px] shadow-sm sm:items-center sm:gap-[18px] sm:px-[36px] sm:py-[20px]"
          >
            <p className="min-w-0 flex-1 text-[12px] font-[400] leading-[17px] text-[#A7A2AB]">
              {item}
            </p>

            <div className="flex shrink-0 flex-col items-center gap-[12px]">
              <button
                type="button"
                className="flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#E7DED6] bg-white"
                aria-label="Edit note"
              >
                <img
                  src="/icons/edit.png"
                  alt=""
                  className="h-[13px] w-[13px] object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => handleDeleteNote(index)}
                className="flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#E7DED6] bg-white"
                aria-label="Delete note"
              >
                <img
                  src="/icons/delete.png"
                  alt=""
                  className="h-[13px] w-[13px] object-contain"
                />
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default LessonNotes;