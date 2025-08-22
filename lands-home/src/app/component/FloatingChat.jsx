"use client";
import React, { useState } from "react";
import Chat from "../../../public/image/Chat.svg";

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-10 right-10 z-50 bg-[#004d4d] text-white px-7 py-3 rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition"
      >
        <img src={Chat.src} alt="Chat Icon" className="w-6 h-6" />
        AI Insights
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-10 w-[400px] h-[520px] bg-gradient-to-b from-[#004d4d] to-[#4db6ac] rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="bg-[#004d4d] text-white p-4 flex justify-between items-center">
            <span className="font-semibold text-lg">AI Insights</span>
            <button onClick={() => setIsOpen(false)} className="text-xl font-bold">
              ×
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto text-gray-900">
            <div className="bg-white/90 p-3 rounded-lg w-fit max-w-[80%] shadow">
              Hey there! 👋 How can I assist you with properties today?
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-white p-3 border-t flex">
            <input
              type="text"
              placeholder="Ask anything about properties..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
            />
            <button className="ml-2 bg-[#004d4d] text-white px-3 py-1 rounded-full hover:bg-[#006666]">
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
