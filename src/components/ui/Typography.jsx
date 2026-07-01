import React from "react";

export const PageTitle = ({ children, className = "" }) => {
  return (
    <h1
      className={`text-4xl md:text-5xl font-bold text-center text-[#242424] tracking-[-0.03em] ${className}`}
    >
      {children}
    </h1>
  );
};

export const PageSubtitle = ({ children, className = "" }) => {
  return (
    <p className={`text-center text-[#A7A7B4] mt-3 text-base font-medium ${className}`}>
      {children}
    </p>
  );
};

export const FieldLabel = ({ children, className = "" }) => {
  return (
    <label className={`block text-lg font-semibold text-[#242424] mb-3 ${className}`}>
      {children}
    </label>
  );
};