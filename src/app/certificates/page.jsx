// src/app/certificates/page.jsx
"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import Profilebutton from "@/components/Profilebutton";
import { useLearningData } from "@/lib/useLearningData";

const certificates = [
  {
    id: 1,
    title: "Module 5 Certificate",
    image: "/certificate.png",
  },
  {
    id: 2,
    title: "Module 5 Certificate",
    image: "/certificate.png",
  },
  {
    id: 3,
    title: "Module 5 Certificate",
    image: "/certificate.png",
  },
];

const CertificateCard = ({ certificate, onView }) => {
  return (
    <div className="min-h-[318px] rounded-[8px] border border-[#0B203F] bg-[#0B203F]/19 px-[20px] pb-[22px] pt-[18px]">
      <h3 className="mb-[15px] text-center text-[16px] font-semibold leading-none text-[#0B203F]">
        {certificate.title}
      </h3>

      <div className="mx-auto h-[207px] w-full max-w-[298px] overflow-hidden bg-white">
        <img
          src={certificate.image}
          alt={certificate.title}
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="mt-[20px] flex items-center justify-center gap-[8px]">
        <button
          type="button"
          className="flex h-[28px] w-[112px] items-center justify-center rounded-full bg-[#0B203F] text-[12px] font-semibold leading-none text-white"
        >
          Download
        </button>

        <button
          type="button"
          onClick={() => onView(certificate)}
          className="flex h-[28px] w-[112px] items-center justify-center rounded-full border border-[#D9C7B9] bg-transparent text-[12px] font-[500] leading-none text-[#0B203F]"
        >
          View
        </button>
      </div>
    </div>
  );
};

const CertificateModal = ({ certificate, onClose }) => {
  if (!certificate) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0B203F]/85 px-4 py-10">
      <div className="relative w-full max-w-[930px]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-0 top-[-54px] z-[210] text-[42px] font-[300] leading-none text-white"
          aria-label="Close certificate"
        >
          X
        </button>

        <img
          src={certificate.image}
          alt={certificate.title}
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
};

const CertificatesPage = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const learning = useLearningData();

  return (
    <main
      className="relative min-h-screen overflow-x-hidden bg-[#F8EFE8] px-4 py-20 sm:px-6 lg:px-[28px] lg:py-[45px]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <section className="w-full lg:ml-[252px] lg:w-[calc(100%-252px)] lg:pr-[28px]">
        <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-base font-[500] leading-[22px] text-[#0B203F] sm:text-[18px]">
              Good Morning {learning.greetingName}
            </p>

            <h1 className="text-xl font-[600] leading-[30px] text-[#0B203F] sm:text-[24px]">
              {learning.gradeLabel || "Student"}
            </h1>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <NotificationDropdown />

            <Profilebutton />
          </div>
        </header>

        <div className="mb-[22px] flex h-[56px] items-center rounded-[24px] border border-[#D8CFC7] bg-transparent px-[30px]">
          <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
            Certificates
          </h2>
        </div>

        <section className="grid grid-cols-1 gap-[18px] md:grid-cols-2 xl:grid-cols-3">
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onView={setSelectedCertificate}
            />
          ))}
        </section>
      </section>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </main>
  );
};

export default CertificatesPage;
