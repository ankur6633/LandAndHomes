"use client";
import React, { useState } from "react";
import HeaderLogo from "../HeaderLogo/page.jsx";
import ImageHero from "../ImageHero/page.jsx";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function UserDetailsForm({ onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  const router = useRouter();

  const isValidName = fullName.trim() && /^[A-Za-z\s]+$/.test(fullName);
  const isValidPhone = /^\d{10}$/.test(phone);
  const isFormValid = isValidName && isValidPhone;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    try {
      const res = await fetch("http://localhost:5000/api/user-details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, city }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Server returned non-JSON:", text);
        alert("Something went wrong. Check console for details.");
        return;
      }

      const data = await res.json();

      if (res.ok) {
        onClose && onClose();
        router.push("/myprofile");
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div
      role="dialog"
      className="
        fixed left-1/2 top-1/2 z-[999] max-h-[90vh] overflow-y-auto
        -translate-x-1/2 -translate-y-1/2 p-4 sm:p-6 shadow-lg duration-200
        animate-in fade-in zoom-in
        rounded-xl md:rounded-3xl w-[90%] sm:w-[88%] h-[85%] sm:h-[92%]
        max-w-7xl bg-white
      "
    >
      <Link href="/" passHref>
        <button
          onClick={onClose}
          className="absolute top-2 right-4 text-xl font-bold text-gray-500 hover:text-black z-50"
          aria-label="Close"
        >
          &times;
        </button>
      </Link>

      <div className="h-[8%] min-h-[60px]">
        <HeaderLogo />
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-[6%] h-[90%] pt-4">
        <div className="w-full lg:w-[45%] flex flex-col justify-center px-2 sm:px-4 lg:px-9 lg:pr-11">
          <div className="max-w-md mx-auto w-full space-y-6 sm:space-y-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#252828]">
              Enter your details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm mb-1">Enter your name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-3"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Enter your email address (optional)
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-3 "
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Phone</label>
                <div className="flex">
                  <span
                    className="
        px-3 py-2 text-[#004449] font-medium whitespace-nowrap 
        rounded-l-md bg-gray-100 border border-r-0 border-gray-300 
        flex items-center text-sm
      "
                  >
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    placeholder="1234567890"
                    value={phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, ""); // only digits
                      setPhone(value);
                    }}
                    maxLength="10"
                    className="w-full border border-gray-300 rounded-r-md px-3 py-3 "
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm mb-1">City</label>
                <input
                  type="text"
                  placeholder="City, State"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-3 "
                />
              </div>

              <button
                type="submit"
                disabled={!isFormValid}
                className="w-full bg-[#7a9b9b] text-white py-2 rounded-md 
                  transition-all duration-300 ease-in-out
                  hover:bg-[#004449] hover:text-[#7a9b9b] hover:scale-105
                  active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Done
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
