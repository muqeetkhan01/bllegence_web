import React from "react";

const SocialButton = ({ icon, alt, className = "", ...props }) => {
  return (
    <button
      className={`w-20 h-20 rounded-2xl bg-[#F8F8F8] flex items-center justify-center shadow-sm ${className}`}
      {...props}
    >
      <img src={icon} className="w-8" alt={alt} />
    </button>
  );
};

export default SocialButton;