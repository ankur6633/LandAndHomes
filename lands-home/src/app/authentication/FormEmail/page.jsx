import React from "react";

export default function FormEmail({ email, setEmail, onSubmit }) {
  // Simple email validation regex
  const isValidEmail = /^\S+@\S+\.\S+$/.test(email);

  // Prevent form default submit and trigger onSubmit if provided
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValidEmail && onSubmit) {
      onSubmit(email);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
      <div className="w-full">
        <label
          htmlFor="email"
          className="block mb-1 text-sm font-medium text-[#5A6363]"
        >
          Enter your email address
        </label>
        <div className="relative flex items-center">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="example@mail.com"
            maxLength={60}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border px-3 py-2 text-sm placeholder:text-muted-foreground
              focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 border-gray-300 
              focus:border-[#004449] focus:ring-2 focus:ring-[#004449] h-10
              transition-colors"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValidEmail}
        className="inline-flex items-center justify-center whitespace-nowrap ring-offset-background transition-colors 
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2 
          disabled:pointer-events-none disabled:opacity-50 border border-[#004449] bg-[#004449] text-white 
          hover:bg-white hover:text-[#004449] rounded-md px-5 py-2 min-h-[40px] font-normal text-sm leading-[130%] cursor-pointer"
      >
        Verify Email ID
      </button>
    </form>
  );
}
