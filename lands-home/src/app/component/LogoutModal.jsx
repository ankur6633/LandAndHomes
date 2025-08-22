"use client";
import React from "react";

export default function LogoutModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null; // 🔥 Don't render if not open

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-[#004d4d] text-white rounded-xl shadow-lg p-8 w-[350px] text-center">
        {/* Icon */}
        <div className="text-4xl mb-4">↪️</div>

        {/* Text */}
        <p className="mb-6 text-lg">Are you sure you want to logout?</p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="bg-white text-[#004d4d] font-semibold px-6 py-2 rounded-md hover:bg-gray-200 cursor-pointer"
          >
            Logout
          </button>
          <button
            onClick={onClose}
            className="border border-white px-6 py-2 rounded-md hover:bg-gray-100 hover:text-[#004d4d] cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
