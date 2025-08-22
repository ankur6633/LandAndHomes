export default function NoticeTerms() {
    return (
      <div className="w-full flex justify-center px-4 py-2 transform relative -top-30 ">
        <p className="text-[14px] text-[#4F5858] font-medium text-center leading-relaxed max-w-md">
          By proceeding, I accept the{" "}
          <a
            href="/terms-and-conditions"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold mx-1"
          >
            Terms &amp; Conditions (T&amp;Cs)
          </a>
          and the <br />
          <a
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold mx-1"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    );
  }
  