'use client'
import React from "react";
import { FaStar } from "react-icons/fa";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import banner from "../../../public/image/banner.png";
import icon from "../../../public/image/iicon.webp";
import dumbalicon from "../../../public/image/dumbbell.png";

const ServiceCard = ({ image, title, description, rating }) => (
  <div className="border rounded-xl shadow-sm p-2 flex flex-col justify-between w-130 h-60 bg-white">
    <div className="gap-4">
      <img
        src={dumbalicon.src}
        alt=""
        className="border border-green-600 rounded-lg h-15 p-2 w-15 hover:bg-gray-100 transition"
        style={{
          filter:
            "brightness(0) saturate(100%) invert(76%) sepia(69%) saturate(313%) hue-rotate(57deg) brightness(95%) contrast(94%)",
        }}
      />
    </div>
    <div className="flex items-center gap-3">
      <img src={icon.src} alt="Service Icon" className="w-10 h-10" />
      <div className="flex gap-40 ">
        <span className="font-semibold">{title}</span>
        <div className="flex items-center text-sm text-gray-500">
          <FaStar className="text-yellow-500 w-4 h-4 mr-1" />
          {rating}
        </div>
      </div>
    </div>
    <p className="text-sm text-gray-600 mb-3">{description}</p>

    {/* Button aligned right and smaller */}
    <div className="flex justify-end">
      <button
        className="rounded-lg font-semibold transition"
        style={{
          backgroundColor: "#ffffff",
          color: "#042d2bff",
          padding: "8px 18px", // smaller size
          fontSize: "14px",
          borderRadius: "6px",
          border: "2px solid #004d4d",
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#042d2bff";
          e.target.style.color = "#ffffff";
          e.target.style.border = "2px solid #006666";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "#ffffff";
          e.target.style.color = "#042d2bff";
          e.target.style.border = "2px solid #004d4d";
        }}
      >
        More Details
      </button>
    </div>
  </div>
);

export default function ServicesSection() {
  const services = [
    {
      image: icon,
      title: "Breeze Design Studio",
      description: "Interior design consultation for stylish home makeovers.",
      rating: "4.2",
    },
    {
      image: icon,
      title: "Breeze Design Studio",
      description: "Interior design consultation for stylish home makeovers.",
      rating: "4.2",
    },
  ];

  return (
    <>
      <Navbar />
      <div>
        {/* Hero Section */}
        <div
          className="flex flex-col md:flex-row items-center justify-between"
          style={{
            backgroundImage: `url(${banner.src})`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            width: "100%",
            height: "65vh",
          }}
        >
          <div className="p-8 md:w-2/5 rounded-xl m-4">
            <h2 className="text-4xl text-teal-900 mb-4">
              Make your rentals easy to manage with our services!
            </h2>
            <p className="text-gray-700 mb-6">
              Subscribe & streamline your rental experience with our hassle-free
              management services!
            </p>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your mail ID"
                className="border border-gray-400 rounded-lg px-4 py-3 flex-1 text-lg text-gray-800 
               focus:outline-none focus:ring-2 focus:ring-teal-500 w-1/2"
                style={{
                  backgroundColor: "#f9fafb",
                  color: "#333333",
                  fontSize: "16px",
                  height: "50px",
                }}
              />

              <button
                className="rounded-lg font-semibold transition w-1/2"
                style={{
                  backgroundColor: "#042d2bff",
                  color: "#ffffff",
                  padding: "12px 28px",
                  fontSize: "16px",
                  borderRadius: "8px",
                  border: "2px solid #004d4d",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "white";
                  e.target.style.color = "#042d2bff";
                  e.target.style.border = "2px solid rgb(7, 61, 61)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#042d2bff";
                  e.target.style.color = "#ffffff";
                  e.target.style.border = "2px solid #004d4d";
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Services List */}
        <section className="p-8 bg-gray-50">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-teal-900">Services</h3>
            <button className="bg-teal-900 text-white px-4 py-2 rounded-lg hover:bg-teal-800 transition">
              + Add Service
            </button>
          </div>
          <div className="flex flex-wrap gap-6">
            {services.map((service, idx) => (
              <ServiceCard key={idx} {...service} />
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
