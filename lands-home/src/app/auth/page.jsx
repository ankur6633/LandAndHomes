'use client'
import React, { useState } from "react";
import { useRouter } from 'next/navigation';
import HeaderLogo from "../authentication/HeaderLogo/page";
import TabsAuth from "../authentication/TabsAuth/page";
import FormPhone from "../authentication/FormPhone/page";
import FormEmail from "../authentication/FormEmail/page";
import NoticeTerms from "../authentication/NoticeTerm/page";
import ImageHero from "../authentication/ImageHero/page";
import OTPVerification from "../authentication/OTPVerification/page";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import HeroSection from "../component/HeroSection";

export default function Auth() {
  const router = useRouter();
  const [tab, setTab] = useState("Phone");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [currentContact, setCurrentContact] = useState("");
  const [contactType, setContactType] = useState("email");

  const API_BASE = "http://localhost:5000"; 

  const handleEmailSubmit = async (emailValue) => {
    try {
      const res = await fetch(`${API_BASE}/send-otp-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailValue })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send OTP");
      }

      setCurrentContact(emailValue);
      setContactType("email");
      setShowOTP(true);
    } catch (error) {
      console.error("Failed to send email OTP:", error);
      alert(error.message || "Could not send OTP to email. Please try again.");
    }
  };

  const handlePhoneSubmit = async (phoneValue) => {
    try {
      const res = await fetch(`${API_BASE}/send-otp-phone`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phoneValue })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send OTP");
      }

      setCurrentContact(phoneValue);
      setContactType("phone");
      setShowOTP(true);
    } catch (error) {
      console.error("Failed to send phone OTP:", error);
      alert(error.message || "Could not send OTP to phone. Please try again.");
    }
  };

  const handleOTPVerify = async (otpValue) => {
    try {
      const res = await fetch(`${API_BASE}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact: currentContact,
          type: contactType,
          otp: otpValue
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Invalid OTP. Please try again.");
      }

      // alert("Verification successful!");
      router.push("/authentication/UserDetails");
    } catch (error) {
      console.error("OTP verification failed:", error);
      alert(error.message || "Something went wrong. Try again.");
    }
  };

  const handleOTPResend = async () => {
    try {
      if (contactType === "email") {
        await handleEmailSubmit(currentContact);
      } else {
        await handlePhoneSubmit(currentContact);
      }
    } catch (error) {
      console.error("Failed to resend OTP:", error);
      alert("Failed to resend OTP. Please try again.");
    }
  };

  const handleClose = () => router.push("/"); // redirects to home

  const openClasses =
    "opacity-100 max-h-[1000px] translate-y-0 pointer-events-auto";
  const closedClasses = "opacity-0 max-h-0 -translate-y-4 pointer-events-none";

  if (showOTP) {
    return (
      <OTPVerification
        contactInfo={currentContact}
        contactType={contactType}
        onVerify={handleOTPVerify}
        onResend={handleOTPResend}
        onClose={handleClose}
      />
    );
  }

  return (
    <>
      <Navbar />
      <HeroSection />
      <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-md z-50">
        <div className="fixed left-1/2 top-1/2 z-50 max-h-[85vh] overflow-y-auto 
          -translate-x-1/2 -translate-y-1/2 p-4 sm:p-6 shadow-lg duration-200 
          animate-in fade-in zoom-in rounded-xl md:rounded-3xl inset-0
          w-[90%] sm:w-[88%] max-w-7xl bg-white flex flex-col lg:flex-row gap-4 lg:gap-[6%] h-[80%] sm:h-[90%]">

          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-xl font-bold text-gray-500 hover:text-black z-50"
            aria-label="Close"
          >
            &times;
          </button>

          {/* LEFT PANEL */}
          <div className="w-full lg:w-[45%] px-2 sm:px-4 lg:pl-2 lg:pr-3 flex flex-col justify-between max-w-full overflow-auto py-4 gap-6">
            <HeaderLogo />
            <div className="flex flex-col items-center space-y-6">
              <div className="text-center">
                <h2 className="text-xl sm:text-2xl lg:text-4xl text-[#252828] font-bold">
                  Start your search with us!
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#4F5858] mt-4 w-[90%] mx-auto">
                  Your next space is just a few clicks away. Sign in to explore exclusive listings—residential, commercial, and more.
                </p>
              </div>

              <div className="w-full max-w-md">
                <TabsAuth tab={tab} setTab={setTab} />
              </div>

              <div className="w-full max-w-md relative min-h-[200px]">
                <div className={`${tab === "Email" ? openClasses : closedClasses}`}>
                  <FormEmail
                    email={email}
                    setEmail={setEmail}
                    onSubmit={handleEmailSubmit}
                  />
                </div>

                <div className={`${tab === "Phone" ? openClasses : closedClasses}`}>
                  <FormPhone
                    phone={phone}
                    setPhone={setPhone}
                    onSubmit={handlePhoneSubmit}
                  />
                </div>
              </div>
            </div>
            <NoticeTerms />
          </div>

          {/* RIGHT PANEL */}
          <div className="hidden lg:block w-full lg:w-[55%] relative rounded-xl overflow-hidden">
            <ImageHero />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}



