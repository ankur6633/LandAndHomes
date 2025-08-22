import React from "react";

/**
 * TabsAuth
 * A dynamic phone/email tab switcher styled with Tailwind.
 * @param {string} tab Current active tab ('Phone' or 'Email')
 * @param {function} setTab Tab switch handler
 *
 * Usage: <TabsAuth tab={tab} setTab={setTab} />
 */
export default function TabsAuth({ tab, setTab }) {
  return (
    <div className="self-center w-full border-1 rounded-xl">
      <div dir="ltr" data-orientation="horizontal" className="w-full">
        <div
          role="tablist"
          aria-orientation="horizontal"
          tabIndex={0}
          className={
            "items-center text-muted-foreground overflow-y-auto whitespace-nowrap bg-transparent h-auto p-0 thin-scrollbar cursor-pointer flex justify-center rounded-lg w-full"
          }
          style={{ outline: "none" }}
        >
          {/* PHONE TAB */}
          <button
            type="button"
            role="tab"
            aria-selected={tab === "Phone"}
            aria-controls="content-Phone"
            data-state={tab === "Phone" ? "active" : "inactive"}
            id="trigger-Phone"
            tabIndex={tab === "Phone" ? 0 : -1}
            className={
              "inline-flex items-center justify-center whitespace-nowrap text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-4 py-2 sm:px-6 m-0 font-[500] w-full border-none rounded-none " +
              (tab === "Phone"
                ? "bg-[#004449] text-white"
                : "text-[#004449] bg-transparent")
            }
            style={{ cursor: "pointer" }}
            onClick={() => setTab("Phone")}
          >
            Phone
          </button>
          {/* EMAIL TAB */}
          <button
            type="button"
            role="tab"
            aria-selected={tab === "Email"}
            aria-controls="content-Email"
            data-state={tab === "Email" ? "active" : "inactive"}
            id="trigger-Email"
            tabIndex={tab === "Email" ? 0 : -1}
            className={
              "inline-flex items-center justify-center whitespace-nowrap text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-4 py-2 sm:px-6 m-0 font-[500] w-full border-none rounded-none " +
              (tab === "Email"
                ? "bg-[#004449] text-white"
                : "text-[#004449] bg-transparent")
            }
            style={{ cursor: "pointer" }}
            onClick={() => setTab("Email")}
          >
            Email
          </button>
        </div>
      </div>
    </div>
  );
}
