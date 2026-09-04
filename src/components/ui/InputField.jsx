import React from "react";

const InputField = ({
  type = "text",
  placeholder = "",
  icon,
  rightIcon = null,
  variant = "outline",
  className = "",
  inputClassName = "",
  children,
  ...props
}) => {
  const wrapperClass =
    variant === "filled"
      ? "group h-16 bg-[#F7F7F8] border border-transparent rounded-full flex items-center px-6 transition-all duration-200 focus-within:border-[#0B203F] focus-within:ring-2 focus-within:ring-[#0B203F]/20"
      : "group h-16 border border-[#D9D9D9] rounded-full flex items-center px-6 transition-all duration-200 focus-within:border-[#0B203F] focus-within:ring-2 focus-within:ring-[#0B203F]/20";

  const iconClass =
    "w-5 h-5 brightness-0 opacity-40 transition-all duration-200 group-focus-within:opacity-100";

  return (
    <div className={`${wrapperClass} ${className}`}>
      {icon ? <img src={icon} className={iconClass} alt="" /> : null}

      <input
        type={type}
        placeholder={placeholder}
        className={`flex-1 ml-4 outline-none bg-transparent text-[#4A4A4A] text-base font-medium placeholder:text-[#A7A7B4] ${inputClassName}`}
        {...props}
      />

      {rightIcon}

      {children ? <div>{children}</div> : null}
    </div>
  );
};

export default InputField;