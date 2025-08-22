'use client';
import React, { useState } from "react";
import { useRouter } from "next/navigation"; 
import { User, Home, List, Briefcase, Activity, Wallet, Bell ,LogOut } from 'lucide-react';

export default function MyProfile() {
  const [firstName, setFirstName] = useState("");
  const router = useRouter();

  return (
    <div className="flex h-screen bg-[#004449]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#004449] text-white flex flex-col justify-between">
        <div>
          <div className="p-4 inline-block rounded-2xl">
            <img src="/image/imgi_1_logoText2.svg" alt="Lands & Homes" className="w-30 " />
          </div>
          <nav className="flex flex-col gap-4 text-[#9ba3a3]">
            {[
              { name: "Home", icon: <Home size={18} className="mr-3" /> },
              { name: "Dashboard", icon: <List size={18} className="mr-3" /> },
              { name: "My Listings", icon: <Briefcase size={18} className="mr-3" /> },
              { name: "My Leads", icon: <User size={18} className="mr-3" /> },
              { name: "My Activity", icon: <Activity size={18} className="mr-3" /> },
              { name: "My Wallet", icon: <Wallet size={18} className="mr-3" /> },
              { name: "My Profile", icon: <User size={18} className="mr-3" /> },
            ].map((item, index) => (
              <div
                key={index}
                className={`px-2 py-3 flex mx-5  items-center  cursor-pointer hover:bg-[#1e5a5e] ${
                  item.name === "My Profile" ? "bg-[#1e5a5e] rounded-md" : ""
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </div>
            ))}

            {/* Notifications */}
            <div className="px-6 py-3 flex items-center justify-between">
              <div className="flex items-center">
                <Bell size={18} className="mr-3" />
                <span>Notifications</span>
              </div>
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">21</span>
            </div>
          </nav>
        </div>
        <div className="p-6">
          <button className="w-full bg-[#e4ede9] text-[#094b4f] px-4 py-2 rounded-md mb-10 flex cursor-pointer"
          onClick={() => router.push("/")} >
            <LogOut className="mr-3"/>Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto bg-white rounded-xl m-4 shadow-lg">
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">My Profile</h1>

        {/* Profile Card */}
        <section className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">My Profile</h2>
          <div className="flex items-center gap-6">
            <div className="w-30 h-30 border border-dashed border-gray-300 rounded-full flex items-center justify-center text-gray-400 shadow-md">
              <span><User size={28} className="text-gray-700" /></span>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Enter your last name"
                className="border border-gray-300 rounded-lg p-2 shadow-sm font-normal text-gray-800"
              />
            </div>
          </div>
        </section>

        {/* Contact Details */}
        <section className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">Contact Details</h2>
          <div className="grid grid-cols-2 gap-4">
            {/* Phone */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-600 mb-1">Phone</label>
              <input
                type="text"
                placeholder="+91 12344-56789"
                className="border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-600 mb-1">Email</label>
              <input
                type="email"
                placeholder="abcd@example.com"
                className="border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>
          </div>
        </section>

        {/* Address Details */}
        <section className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-lg font-medium mb-4">Address Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address Line 01
              </label>
              <input
                type="text"
                placeholder="Enter address line 01"
                className="w-full border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address Line 02
              </label>
              <input
                type="text"
                placeholder="Enter address line 02"
                className="w-full border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                State
              </label>
              <input
                type="text"
                placeholder="Telangana"
                className="w-full border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                City
              </label>
              <input
                type="text"
                placeholder="Hyderabad"
                className="w-full border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PIN Code
              </label>
              <input
                type="text"
                placeholder="500001"
                className="w-full border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Landmark
              </label>
              <input
                type="text"
                placeholder="Near XYZ Mall"
                className="w-full border border-gray-300 rounded-lg p-3 shadow-sm font-normal text-gray-800"
              />
            </div>
          </div>
        </section>

        {/* Submit Button */}
        <div className="mt-6 flex justify-center">
          <button
            className="w-80 text-white bg-[#026c5f] px-4 py-2 rounded-md font-semibold shadow-lg hover:shadow-xl transition"
          >
            Submit
          </button>
        </div>
      </main>
    </div>
  );
}
