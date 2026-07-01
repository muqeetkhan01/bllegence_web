import React from "react";

const PrimaryButton = ({ children, className = "", type = "button", ...props }) => {
  return (
    <button
      type={type}
      className={`w-full h-16 bg-[#AF7240] hover:bg-[#9D6437] transition rounded-full text-white text-2xl font-semibold ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;