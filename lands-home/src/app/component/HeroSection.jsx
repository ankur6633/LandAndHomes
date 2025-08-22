'use client'
import React, { useState } from "react";
// import bg from "../assets/download.png";
import bg from "../../../public/image/download.png";

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState("Rent");
  const [city, setCity] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const cities = [
    "Bengaluru",
    "Mumbai",
    "Delhi",
    "Pune",
    "Chennai",
    "Hyderabad",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Indore",
  ];

  const filteredCities = cities.filter((c) =>
    c.toLowerCase().includes(city.toLowerCase())
  );

  return (
    <main className="mx-[1%] md:mx-5 lg:mx-8 px-4">
      <div className="w-full h-fit rounded-[40px]" style={{ opacity: 1 }}>
        <div
          className="flex flex-col gap-[10%] md:gap-[17%] lg:gap-[11%] xl:gap-[12%] 2xl:gap-[20%] w-full h-[80vh] bg-cover bg-center bg-no-repeat rounded-[40px] p-[6%] md:p-[4%]"
          style={{ backgroundImage: `url(${bg.src})` }}
        >
          {/* Headings */}
          <div className="space-y-2 text-left w-full sm:w-[90%] md:w-[70%] lg:w-[50%] xl:w-[38%] 2xl:w-[35%]">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-0">
              Find your dream <br /> home,
              <span className="text-green-400 opacity-80"> effortlessly.</span>
            </h1>
            <p className="text-left text-[#707D7D] text-base lg:mt-4 w-[90%] leading-6">
              We provide a complete service for the sale, purchase, or rental of
              real estate.
            </p>
          </div>

          {/* Search Area */}
          <div className="w-full pb-4 md:pb-8">
            <div className="relative w-full mx-auto sm:pr-17">
              {/* Tabs */}
              <div className="flex items-center">
                <button
                  onClick={() => setActiveTab("Rent")}
                  className={`px-[23px] py-[11px] font-medium text-[14px] tracking-[1.7px] transition-all rounded-t-[15px] rounded-b-none shadow-md ${
                    activeTab === "Rent"
                      ? "text-gray-800 bg-white"
                      : "text-gray-500 bg-[#e6eced]"
                  }`}
                >
                  Rent
                </button>
                <button
                  onClick={() => setActiveTab("Buy")}
                  className={`px-[23px] py-[11px] font-medium text-[14px] tracking-[1.7px] transition-all rounded-t-[15px] rounded-b-none shadow-md ${
                    activeTab === "Buy"
                      ? "text-gray-800 bg-white"
                      : "text-gray-500 bg-[#e6eced]"
                  }`}
                >
                  Buy
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative z-0">
                <div className="relative flex items-center bg-white px-1 sm:px-3 py-4 gap-2 rounded-tr-[20px] rounded-br-[20px] rounded-bl-[20px] rounded-tl-none z-10 flex-wrap">
                  
                  {/* City Input + Clear Button */}
                  <div className="flex items-center  relative">
                    <div className="relative">
                      <input
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          setShowDropdown(true);
                        }}
                        onFocus={() => setShowDropdown(true)}
                        className="w-40 px-3 py-4 border rounded-lg placeholder:text-sm text-gray-700 pr-8 h-10 border-gray-300 focus:border-green-600 focus:ring-green-600"
                        placeholder="Select City"
                        type="text"
                      />
                      {/* Dropdown Arrow */}
                      <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                     
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      
                      </div>

                      {/* Dropdown List */}
                      {showDropdown && filteredCities.length > 0 && (
                        <ul className="absolute top-full left-0 bg-white border border-gray-200 rounded-lg shadow-md max-h-40 overflow-y-auto z-50">
                          {filteredCities.map((c) => (
                            <li
                              key={c}
                              onClick={() => {
                                setCity(c);
                                setShowDropdown(false);
                              }}
                              className="px-3 py-2 cursor-pointer hover:bg-green-100"
                            >
                              {c}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                   
                  </div>

                  {/* Search Input */}
                  <input
                    placeholder="Search e.g. '4 BHK in Indiranagar'"
                    className="flex relative cursor-pointer truncate bg-transparent outline-none text-gray-700 placeholder-[#707D7D] text-sm font-medium h-full min-w-[5rem] sm:ml-2 my-2 text-left"
                    type="text"
                  />

                  {/* Search Button */}
                  <button className="absolute right-2 sm:w-12 sm:h-12 w-10 h-10 flex items-center justify-center rounded-xl bg-green-600 text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="25"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
