import React from "react";

export default function Footer() {
  return (
    <footer className="fixed w-full bg-white mt-2 px-10 flex flex-col md:flex-row justify-between items-center  border-gray-200 bottom-0">
      {/* Left: Policy Links */}
      <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-2 text-sm text-[#003333] ">
        <a href="/privacy-policy">Privacy Policy</a>
        <span>|</span>
        <a href="/terms">Terms & Conditions</a>
        <span>|</span>
        <a href="/gdpr">GDPR</a>
        <span>|</span>
        <a href="/refund">Refund Policies</a>
        <span>|</span>
        <a href="/disclaimer">Disclaimer</a>
      </div>

    </footer>
  );
}
