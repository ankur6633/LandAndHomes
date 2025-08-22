'use client'
import { useState } from "react";
import houseIcon from "../../../public/image/house.svg";
import handshakeIcon from "../../../public/image/handshake.svg";
import buildingIcon from "../../../public/image/building.svg";
// import {Link} from "react-router";
// import { useRouter} from "next/router";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
export default function AddPropertyModal({ onClose }) {
  const [selectedRole, setSelectedRole] = useState("");
 const router =useRouter();
  const roles = [
    { id: "owner", label: "Owner", icon: houseIcon.src },
    { id: "agent", label: "Agent", icon: handshakeIcon.src },
    { id: "builder", label: "Builder", icon: buildingIcon.src },
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-md z-50 ">
      <div
        className="rounded-2xl bg-white shadow-lg flex flex-col "
        style={{
          width: "520px", // exact width from screenshot
          height: "640px", // exact height from screenshot
        }}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-black">Add Property</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-600"
          >
            ✖
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-sm font-medium text-gray-500 mb-4">Who are you?</p>

          <div className="flex flex-col gap-6 flex-1">
            {roles.map((role) => (
              <label
                key={role.id}
              className={`flex items-center justify-between border rounded-lg p-7 cursor-pointer transition ${
                  selectedRole === role.id
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                {/* Left side: icon above text */}
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={role.icon}
                    alt={role.label}
                    className="w-6 h-6 filter grayscale opacity-70"
                  />
                  <span className="font-medium text-gray-600">{role.label}</span>
                </div>

                {/* Right side: radio */}
                <input
                  type="radio"
                  name="role"
                  value={role.id}
                  checked={selectedRole === role.id}
                  onChange={() => setSelectedRole(role.id)}
                  className="form-radio h-4 w-4 text-green-600"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 flex justify-end">
          <Link href ="/auth" >
          <button
            disabled={!selectedRole}
          
          className="border border-[#004449] bg-[#004449] text-white hover:bg-white hover:text-[#004449] h-12 px-3 py-2 rounded-md"
            >
            Continue
          </button> </Link>
        </div>
      </div>
    </div>
  );
}





