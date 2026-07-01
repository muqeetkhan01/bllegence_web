import React from "react";

const Divider = ({ text, className = "" }) => {
  return (
    <div className={`flex items-center gap-5 mt-12 ${className}`}>
      <div className="flex-1 h-px bg-[#D9D9D9]"></div>
      <span className="text-[#A7A7B4] text-base font-medium">{text}</span>
      <div className="flex-1 h-px bg-[#D9D9D9]"></div>
    </div>
  );
};

export default Divider;