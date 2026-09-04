// src/components/parent-confirm-Booking.jsx
"use client";

import React, { useState } from "react";

export default function ParentConfirmBooking({ onBack, onConfirm }) {
  const [selectedMethod, setSelectedMethod] = useState("apple");
  const [selectedCard, setSelectedCard] = useState("card-1");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [formData, setFormData] = useState({
    cardName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const paymentModeLabel =
    selectedMethod === "apple"
      ? "Apple Pay"
      : selectedMethod === "mastercard"
      ? "Mastercard"
      : "Paypal";

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleConfirmClick = () => {
    setShowSuccessPopup(true);
  };

  const handlePopupClose = () => {
    setShowSuccessPopup(false);
    onConfirm?.();
  };

  return (
    <section className="relative w-full">
      <div className="mb-[18px] flex min-h-[58px] items-center rounded-[24px] border border-[#DCCFC3] px-[18px] py-3 sm:px-[30px] sm:py-[10px]">
        <h2 className="text-[22px] font-[500] leading-none text-[#0B203F]">
          Select Payment Method
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-y-8 xl:grid-cols-[1fr_420px] xl:gap-x-[44px]">
        <div className="pt-[26px]">
          <div className="flex flex-wrap gap-[18px]">
            <button
              type="button"
              onClick={() => setSelectedMethod("apple")}
              className={`flex h-[61px] w-[130px] items-center justify-center rounded-[24px] bg-white transition ${
                selectedMethod === "apple"
                  ? "border border-[#0B203F]"
                  : "border border-transparent"
              }`}
            >
              <img
                src="/icons/apple.png"
                alt="Apple Pay"
                className="h-[31px] w-[31px] object-contain"
              />
            </button>

            <button
              type="button"
              onClick={() => setSelectedMethod("mastercard")}
              className={`flex h-[61px] w-[130px] items-center justify-center rounded-[24px] bg-white transition ${
                selectedMethod === "mastercard"
                  ? "border border-[#0B203F]"
                  : "border border-transparent"
              }`}
            >
              <img
                src="/icons/mastercard.png"
                alt="Mastercard"
                className="h-[30px] w-[51px] object-contain"
              />
            </button>

            <button
              type="button"
              onClick={() => setSelectedMethod("paypal")}
              className={`flex h-[61px] w-[130px] items-center justify-center rounded-[24px] bg-white transition ${
                selectedMethod === "paypal"
                  ? "border border-[#0B203F]"
                  : "border border-transparent"
              }`}
            >
              <img
                src="/icons/paypal.png"
                alt="Paypal"
                className="h-[30px] w-[51px] object-contain"
              />
            </button>
          </div>

          <div className="mt-[42px]">
            <h3 className="text-[18px] font-[600] leading-[28px] text-[#0B203F]">
              Save Card
            </h3>

            <p className="mt-[4px] text-[14px] font-[400] leading-[20px] text-[#AAA39D]">
              You Have a 2Creadit Card
            </p>

            <div className="mt-[16px] flex flex-col gap-[14px] lg:flex-row">
              <button
                type="button"
                onClick={() => setSelectedCard("card-1")}
                className="w-full max-w-[320px] rounded-[22px] text-left"
              >
                <div className="h-[184px] rounded-[22px] bg-[#0B203F] px-[22px] pb-[18px] pt-[18px] text-white">
                  <div className="flex items-start justify-between">
                    <p className="text-[16px] font-[500] leading-[24px]">
                      Card Holder’s Name
                    </p>

                    <img
                      src="/icons/mastercard.png"
                      alt="Mastercard"
                      className="h-[22px] w-[40px] object-contain"
                    />
                  </div>

                  <p className="mt-[24px] text-[16px] font-[500] tracking-[1.5px]">
                    •••• •••• •••• 5037
                  </p>

                  <div className="mt-[20px] flex items-end justify-between">
                    <div>
                      <p className="text-[11px] font-[500] leading-[14px] text-white">
                        VALID THRU
                      </p>
                      <p className="mt-[4px] text-[14px] font-[500] leading-[20px]">
                        05/28
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] font-[500] leading-[14px] text-white">
                        Balance
                      </p>
                      <p className="mt-[4px] text-[14px] font-[500] leading-[20px]">
                        $1149
                      </p>
                    </div>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedCard("card-2")}
                className="w-full max-w-[320px] rounded-[22px] text-left"
              >
                <div className="h-[174px] rounded-[22px] bg-white px-[22px] pb-[18px] pt-[18px] text-[#0B203F]">
                  <div className="flex items-start justify-between">
                    <p className="text-[16px] font-[500] leading-[24px]">
                      Card Holder’s Name
                    </p>
                  </div>

                  <p className="mt-[24px] text-[16px] font-[500] tracking-[1.5px]">
                    ....
                  </p>

                  <div className="mt-[20px] flex items-end justify-between">
                    <div>
                      <p className="text-[11px] font-[500] leading-[14px] text-[#3A3743]">
                        VALID THRU
                      </p>
                      <p className="mt-[4px] text-[14px] font-[500] leading-[20px]">
                        05/28
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] font-[500] leading-[14px] text-[#3A3743]">
                        Balance
                      </p>
                      <p className="mt-[4px] text-[14px] font-[500] leading-[20px]">
                        $1149
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <button
              type="button"
              className="mt-[14px] inline-flex items-center gap-[8px] whitespace-nowrap text-[16px] font-[500] leading-[24px] text-[#0B203F]"
            >
              <span className="text-[24px] leading-none">+</span>
              <span className="underline underline-offset-2">Add New Card</span>
            </button>
          </div>

          <div className="mt-[26px] flex items-end justify-between">
            <div>
              <h3 className="text-[18px] font-[600] leading-[28px] text-[#0B203F]">
                Pay Now
              </h3>
              <p className="mt-[6px] text-[16px] font-[400] leading-[24px] text-[#0B203F]">
                Total
              </p>
            </div>

            <p className="text-[28px] font-[600] leading-[38px] text-[#0B203F]">
              $05.00
            </p>
          </div>

          <div className="mt-[118px] flex flex-col items-stretch justify-end gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-[56px] min-w-[218px] items-center justify-center rounded-full border border-[#0B203F] bg-transparent px-8 text-[18px] font-[600] text-[#0B203F]"
            >
              Cancel booking
            </button>

            <button
              type="button"
              onClick={handleConfirmClick}
              className="inline-flex h-[56px] min-w-[218px] items-center justify-center rounded-full bg-[#0B203F] px-8 text-[18px] font-[600] text-white"
            >
              Confirm booking
            </button>
          </div>
        </div>

        <div className="rounded-[28px] bg-white px-[34px] pb-[40px] pt-[28px]">
          <div className="rounded-[24px] bg-[#0B203F] px-[26px] pb-[24px] pt-[22px] text-white">
            <div className="flex items-start justify-between">
              <p className="text-[16px] font-[500] leading-[24px]">
                Card Holder’s Name
              </p>

              <img
                src="/icons/mastercard.png"
                alt="Mastercard"
                className="h-[22px] w-[40px] object-contain"
              />
            </div>

            <p className="mt-[28px] text-[18px] font-[500] tracking-[2px]">
              •••• •••• •••• 5037
            </p>

            <div className="mt-[24px] flex items-end justify-between">
              <div>
                <p className="text-[12px] font-[500] leading-[15px] text-white">
                  VALID THRU
                </p>
                <p className="mt-[4px] text-[14px] font-[500] leading-[20px]">
                  05/28
                </p>
              </div>

              <div className="text-right">
                <p className="text-[12px] font-[500] leading-[15px] text-white">
                  Balance
                </p>
                <p className="mt-[4px] text-[14px] font-[500] leading-[20px]">
                  $1149
                </p>
              </div>
            </div>
          </div>

          <div className="mt-[28px]">
            <label className="block text-[14px] font-[600] leading-[20px] text-[#0B203F]">
              Card Name
            </label>
            <input
              type="text"
              value={formData.cardName}
              onChange={(e) => handleChange("cardName", e.target.value)}
              placeholder="Write Here"
              className="mt-[10px] h-[46px] w-full rounded-full bg-[#F5EDE5] px-[22px] text-[15px] font-[400] text-[#0B203F] outline-none placeholder:text-[#B8AEA5]"
            />
          </div>

          <div className="mt-[14px]">
            <label className="block text-[14px] font-[600] leading-[20px] text-[#0B203F]">
              Card Number
            </label>
            <input
              type="text"
              value={formData.cardNumber}
              onChange={(e) => handleChange("cardNumber", e.target.value)}
              placeholder="Write Here"
              className="mt-[10px] h-[46px] w-full rounded-full bg-[#F5EDE5] px-[22px] text-[15px] font-[400] text-[#0B203F] outline-none placeholder:text-[#B8AEA5]"
            />
          </div>

          <div className="mt-[14px] grid grid-cols-2 gap-[26px]">
            <div>
              <label className="block text-[14px] font-[600] leading-[20px] text-[#0B203F]">
                Expiry Date
              </label>
              <input
                type="text"
                value={formData.expiryDate}
                onChange={(e) => handleChange("expiryDate", e.target.value)}
                placeholder="Write Here"
                className="mt-[10px] h-[46px] w-full rounded-full bg-[#F5EDE5] px-[22px] text-[15px] font-[400] text-[#0B203F] outline-none placeholder:text-[#B8AEA5]"
              />
            </div>

            <div>
              <label className="block text-[14px] font-[600] leading-[20px] text-[#0B203F]">
                CVV
              </label>
              <input
                type="text"
                value={formData.cvv}
                onChange={(e) => handleChange("cvv", e.target.value)}
                placeholder="Write Here"
                className="mt-[10px] h-[46px] w-full rounded-full bg-[#F5EDE5] px-[22px] text-[15px] font-[400] text-[#0B203F] outline-none placeholder:text-[#B8AEA5]"
              />
            </div>
          </div>

          <button
            type="button"
            className="mt-[46px] inline-flex h-[56px] w-full items-center justify-center rounded-full bg-[#0B203F] px-8 text-[18px] font-[600] text-white"
          >
            Add New Card
          </button>
        </div>
      </div>

      {showSuccessPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-4">
          <div
            className="absolute inset-0"
            onClick={handlePopupClose}
          />

 <div className="relative z-[101] w-full max-w-[414px] rounded-[34px] bg-white px-[30px] pb-[34px] pt-[104px] shadow-none">
  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[34%]">
    <div className="flex h-[116px] w-[116px] items-center justify-center rounded-full bg-[#0B203F]/10">
      <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full bg-[#0B203F]">
        <img
          src="/icons/tick.png"
          alt="Success"
          className="h-[40px] w-[40px] object-contain"
        />
      </div>
    </div>
  </div>

  <div className="text-center">
    <p className="text-[18px] font-[600] leading-[22px] text-[#0B203F]">
      Great
    </p>
    <h3 className="mt-[8px] text-[24px] font-semibold leading-[30px] text-[#0B203F]">
      Booking Confirm
    </h3>
  </div>

  <div className="mt-[34px] space-y-[24px]">
    <div className="flex items-center justify-between gap-4">
      <span className="text-[16px] font-[400] leading-[22px] text-[#7E7B84]">
        Payment Mode
      </span>
      <span className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
        {paymentModeLabel}
      </span>
    </div>

    <div className="flex items-center justify-between gap-4">
      <span className="text-[16px] font-[400] leading-[22px] text-[#7E7B84]">
        Total Amount
      </span>
      <span className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
        $23.00
      </span>
    </div>

    <div className="flex items-center justify-between gap-4">
      <span className="text-[16px] font-[400] leading-[22px] text-[#7E7B84]">
        Booking Date
      </span>
      <span className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
        Apr 10, 2023
      </span>
    </div>

    <div className="flex items-center justify-between gap-4">
      <span className="text-[16px] font-[400] leading-[22px] text-[#7E7B84]">
        Booking Time
      </span>
      <span className="text-[16px] font-[500] leading-[22px] text-[#0B203F]">
        10:45 am
      </span>
    </div>
  </div>
</div>
        </div>
      )}
    </section>
  );
}