"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import AddPropertyModal from "../AddProperty/page.jsx";

export default function Navbar() {
  const [languageMenu, setLanguageMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false);

  return (
    <div className="top-0 w-full p-5">
      <div className="w-full flex h-auto items-center justify-between  px-3  ">
        {/* Left Section: Logo & Links */}
        <div className="flex items-center gap-10">
          {/* Logo */}
          <Link href="/" className="flex items-center">
      <img
        src="/image/Logo.jpg"
        alt="Logo"
        className="h-12 w-auto object-contain"
      />
    </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex gap-10 text-[16px]">
            <Link
              href="/about"
              className="cursor-pointer font-medium text-primary-dark hover:text-primary-light"
            >
              About
            </Link>
            <Link
              className="cursor-pointer font-medium text-primary-dark hover:text-primary-light"
              href="/advertisment"
            >
              Advertisement
            </Link>
            <Link
              className="cursor-pointer font-medium text-primary-dark hover:text-primary-light"
              href="/services"
            >
              Services
            </Link>
            <Link
              className="cursor-pointer font-medium text-primary-dark hover:text-primary-light"
              href="/demo"
            >
              Demo
            </Link>
          </nav>
        </div>

        {/* Right Section: Language, Buttons, Mobile */}
        <div className="flex items-center gap-4">
          {/* Desktop Language & Buttons */}
          <div className="hidden lg:flex gap-4 items-center">
            {/* Language Selector */}
            <div className="relative">
              <button
                className="flex items-center gap-2 bg-white/90 border border-gray-200 rounded-2xl text-sm cursor-pointer h-12 px-5 py-3 hover:bg-gray-50"
                onClick={() => setLanguageMenu(!languageMenu)}
              >
                <span className="text-gray-700 text-[16px]">🇺🇸</span>
                <span className="text-gray-700 text-[15px]">English</span>
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {languageMenu && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-10">
                  <button className="w-full px-4 py-3 text-sm hover:bg-gray-50 text-left">
                    English
                  </button>
                  <button className="w-full px-4 py-3 text-sm hover:bg-gray-50 text-left">
                    हिन्दी
                  </button>
                  <button className="w-full px-4 py-3 text-sm hover:bg-gray-50 text-left">
                    ಕನ್ನಡ
                  </button>
                  <button className="w-full px-4 py-3 text-sm hover:bg-gray-50 text-left">
                    தமிழ்
                  </button>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {/* Request Property Button */}
            <Link href="/auth">
              <button className="border border-[#004449] text-[#004449] bg-white hover:bg-[#004449] hover:text-white h-12 px-2 sm:px-3 py-2 rounded-md text-sm sm:text-base whitespace-nowrap">
                Request Property
              </button>
            </Link>

            {/* Add Property Button */}
            <button
              onClick={() => setIsAddPropertyOpen(true)}
              className="border border-[#004449] bg-[#004449] text-white hover:bg-white hover:text-[#004449] h-12 px-2 sm:px-3 py-2 rounded-md text-sm sm:text-base whitespace-nowrap"
            >
              Add Property
            </button>

            {isAddPropertyOpen && (
              <AddPropertyModal onClose={() => setIsAddPropertyOpen(false)} />
            )}

            {/* Profile Icon */}

            <Link href="/auth">
              <div className="w-9 h-9 rounded-full bg-green border-2 border-[#004449] flex items-center justify-center hover:shadow-md">
                <div className="w-5 h-5 rounded-full bg-[#004449] flex items-center justify-center">
                  <FaUser className="text-white text-xs" />
                </div>
              </div>
            </Link>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="lg:hidden flex items-center gap-4">
            {/* Profile Icon (unchanged) */}
            <Link href="/auth">
              <svg
                className="text-primary cursor-pointer"
                height="30"
                width="30"
                viewBox="0 0 256 256"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" />
              </svg>
            </Link>

            {/* Hamburger Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary focus:outline-none"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white px-5 py-4 space-y-3 shadow-md">
          <Link href="/about" className="block text-gray-800 text-base">
            About
          </Link>
          <Link href="/advertisement" className="block text-gray-800 text-base">
            Advertisement
          </Link>
          <Link href="/services" className="block text-gray-800 text-base">
            Services
          </Link>
          <Link href="/demo" className="block text-gray-800 text-base">
            Demo
          </Link>
          <hr />
          <Link href="/auth">
            <button className="w-full text-left border border-[#004449] text-[#004449] hover:bg-[#004449] hover:text-white px-4 py-2 rounded-md text-sm">
              Request Property
            </button>
          </Link>
          <button
            onClick={() => setIsAddPropertyOpen(true)}
            className="w-full text-left bg-[#004449] text-white hover:bg-white hover:text-[#004449] border border-[#004449] px-4 py-2 rounded-md text-sm"
          >
            Add Property
          </button>
          {isAddPropertyOpen && (
            <AddPropertyModal onClose={() => setIsAddPropertyOpen(false)} />
          )}
        </div>
      )}
    </div>
  );
}
