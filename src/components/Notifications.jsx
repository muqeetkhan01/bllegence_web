"use client";

import React, { useEffect, useRef, useState } from "react";

const unreadNotifications = [
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
];

const readNotifications = [
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
  {
    title: "Notification Heading",
    time: "2 Hours ago",
    message:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been",
  },
];

const NotificationCard = ({ notification, type }) => {
  return (
    <div className="relative min-h-[82px] rounded-[10px] bg-[#FFF6EF] px-4 py-4 shadow-[0_6px_18px_rgba(180,116,61,0.04)] sm:min-h-[88px] sm:px-[22px] sm:py-[20px]">
      <span
        className={`absolute left-0 top-[22px] h-[50px] w-[5px] sm:top-[24px] sm:h-[56px] sm:w-[6px] ${
          type === "unread" ? "bg-[#0B203F]" : "bg-[#CFCFCF]"
        }`}
      />

      <div className="flex items-start justify-between gap-3">
        <h4 className="text-[12px] font-semibold leading-none text-[#0B203F] sm:text-[14px]">
          {notification.title}
        </h4>

        <span className="shrink-0 text-[10px] font-[500] leading-none text-[#0B203F] sm:text-[12px]">
          {notification.time}
        </span>
      </div>

      <p className="mt-[10px] max-w-[330px] text-[11px] font-[400] leading-[15px] text-[#6F6A73] sm:mt-[12px] sm:text-[13px] sm:leading-[17px]">
        {notification.message}
      </p>
    </div>
  );
};

const NotificationSection = ({ title, type, notifications }) => {
  return (
    <div className={type === "read" ? "mt-[22px]" : "mt-[28px]"}>
      <div className="mb-[14px] flex items-center gap-4 sm:mb-[16px] sm:gap-[24px]">
        <h3 className="shrink-0 text-[12px] font-semibold leading-none text-[#0B203F] sm:text-[14px]">
          {title}
        </h3>

        <div className="h-px flex-1 bg-[#D9D4CE]" />
      </div>

      <div className="space-y-[12px]">
        {notifications.map((notification, index) => (
          <NotificationCard
            key={`${type}-${index}`}
            notification={notification}
            type={type}
          />
        ))}
      </div>
    </div>
  );
};

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const wrapperRef = useRef(null);

  useEffect(() => {
    const handlePageClick = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePageClick);

    return () => {
      document.removeEventListener("mousedown", handlePageClick);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm transition hover:shadow-md"
        aria-label="Notifications"
      >
        <img
          src="/icons/bell.png"
          alt=""
          className="h-5 w-5 object-contain"
        />
      </button>

      {isOpen && (
        <div className="fixed left-4 right-4 top-[84px] z-[100] max-h-[calc(100vh-104px)] overflow-y-auto rounded-[18px] bg-white px-5 py-7 shadow-[0_18px_50px_rgba(11,32,63,0.12)] sm:left-auto sm:right-[72px] sm:top-[96px] sm:w-[496px] sm:px-[34px] sm:py-[40px]">
          <h2 className="text-[24px] font-semibold leading-none text-[#0B203F] sm:text-[28px]">
            Notifications
          </h2>

          <NotificationSection
            title="Unread Notification"
            type="unread"
            notifications={unreadNotifications}
          />

          <NotificationSection
            title="Read Notification"
            type="read"
            notifications={readNotifications}
          />
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;