import React from "react";

const PrimaryButton = ({ children, className = "", type = "button", ...props }) => {
  return (
    <button
      type={type}
      className={`w-full h-16 bg-[#0B203F] hover:bg-[#07162C] transition rounded-full text-white text-2xl font-semibold ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;