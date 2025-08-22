'use client'
import React, { useState, useRef, useEffect } from "react";
import HeaderLogo from "../HeaderLogo/page";
import ImageHero from "../ImageHero/page";
import { useRouter } from 'next/navigation'

const OTP_LENGTH = 4;

export default function OTPVerification({
  contactInfo,
  contactType,
  onVerify,
  onResend,
  onClose,
}) {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [resendVisible, setResendVisible] = useState(false);
  const [countdown, setCountdown] = useState(120);
  const inputRefs = useRef([]);

  // Countdown logic only
  useEffect(() => {
    if (resendVisible) return;
    const id = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setResendVisible(true);
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [resendVisible]);

  const handleOtpChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;
    setOtp((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (otp[index]) {
        setOtp((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setOtp((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpString = otp.join("");
    if (otpString.length === OTP_LENGTH) {
      setIsLoading(true);
      try {
        await onVerify(otpString);
      } finally {
        setIsLoading(false);
      }
    } else {
      alert('Enter otp correctly');
    }
  };

  const handleResend = async () => {
    setOtp(Array(OTP_LENGTH).fill(''));
    setResendVisible(false);
    setCountdown(120);
    inputRefs.current[0]?.focus();
    if (onResend) await onResend();
  };

  const isComplete = otp.every((digit) => digit !== "");
  const maskedContact =
    contactType === "phone"
      ? `+91*******${contactInfo.slice(-4)}`
      : `${contactInfo.slice(0, 2)}****@${contactInfo.split("@")[1]}`;

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div
      role="dialog"
      className="
        fixed left-1/2 top-1/2 z-[999] max-h-[90vh] overflow-y-auto 
        -translate-x-1/2 -translate-y-1/2 p-4 sm:p-6 shadow-lg duration-200 
        animate-in fade-in zoom-in slide-in-from-left-1/2 slide-in-from-top-[48%]
        rounded-xl md:rounded-3xl w-[90%] sm:w-[88%] h-[85%] sm:h-[92%] 
        max-w-7xl bg-white
      "
    >
      <button
        onClick={onClose}
        className="absolute top-2 right-4 text-xl font-bold text-gray-500 hover:text-black z-50"
        aria-label="Close"
      >
        &times;
      </button>

      <div className="h-[8%] min-h-[60px]">
        <HeaderLogo onClose={onClose} />
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-[6%] h-[90%] pt-4">
        <div className="w-full lg:w-[45%] flex flex-col justify-center px-2 sm:px-4 lg:px-9 lg:pr-11">
          <div className="max-w-md mx-auto w-full space-y-6 sm:space-y-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-[#252828] leading-tight">
              Verify your {contactType === "phone" ? "number" : "email"}!
            </h2>

            <div className="text-center space-y-1">
              <p className="text-sm text-[#707D7D]">Please enter the code sent to</p>
              <p className="text-sm text-[#707D7D] font-bold underline break-all">{maskedContact}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              <div className="flex justify-center">
                <div className="flex items-center gap-2 sm:gap-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="
                        w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16
                        text-lg sm:text-xl lg:text-2xl font-semibold text-center
                        border border-[#9BA3A3] rounded-lg sm:rounded-xl
                        focus:outline-none focus:ring-2 focus:ring-[#004449] focus:border-[#004449]
                        text-[#004449] bg-white
                        disabled:opacity-50 disabled:cursor-not-allowed
                      "
                      disabled={isLoading}
                    />
                  ))}
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-[#343838] mb-6 sm:mb-8">
                  Didn't receive the code?{' '}
                  {resendVisible ? (
                    <button
                      type="button"
                      onClick={handleResend}
                      className="text-[#004449] font-medium hover:underline cursor-pointer"
                      disabled={isLoading}
                    >
                      Resend OTP
                    </button>
                  ) : (
                    <span className="text-[#9BA3A3] font-medium">{formatTime(countdown)}</span>
                  )}
                </p>
              </div>

              <button
                onClick={handleSubmit}
                type="submit"
                disabled={!isComplete || isLoading}
                className="
                  w-full inline-flex items-center justify-center whitespace-nowrap
                  ring-offset-background transition-colors focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2
                  disabled:pointer-events-none disabled:opacity-50
                  border border-[#004449] bg-[#004449] text-white
                  hover:bg-white hover:text-[#004449]
                  rounded-md px-5 py-3 sm:py-4 font-normal text-sm sm:text-base
                  min-h-[48px] cursor-pointer
                "
              >
                {isLoading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>
          </div>
        </div>

        <div className="hidden lg:block w-full lg:w-[55%] relative rounded-xl overflow-hidden">
          <ImageHero />
        </div>
      </div>
    </div>
  );
}