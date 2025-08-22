import React from "react";

export default function FormPhone({ phone, setPhone, onSubmit }) {
  const isValid = phone.length === 10 && /^\d+$/.test(phone);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid && onSubmit) {
      onSubmit(phone);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
      <div className="w-full">
        <label
          htmlFor="phone"
          className="block mb-1 text-sm font-medium text-[#5A6363]"
        >
          Enter your phone number
        </label>
        <div className="relative flex">
          <span
            className="
            px-3 py-2 text-[#004449] font-medium whitespace-nowrap 
            rounded-l-lg bg-gray-100 border border-r-0 border-gray-300 
            flex items-center text-sm
          "
          >
            🇮🇳 +91
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="0000000000"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            pattern="[0-9]*"
            inputMode="numeric"
            className="
              flex-1 rounded-r-lg border px-3 py-2 text-sm
              placeholder:text-muted-foreground focus:outline-none
              disabled:cursor-not-allowed disabled:opacity-50 border-gray-300
              focus:border-[#004449] focus:ring-2 focus:ring-[#004449]
              transition-colors h-10
            "
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="
          w-full inline-flex items-center justify-center whitespace-nowrap
          ring-offset-background transition-colors focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2
          disabled:pointer-events-none disabled:opacity-50
          border border-[#004449] bg-[#004449] text-white
          hover:bg-white hover:text-[#004449]
          rounded-md px-5 py-2 font-normal text-sm
          min-h-[40px] cursor-pointer
        "
      >
        Verify Phone Number
      </button>
    </form>
  );
}
