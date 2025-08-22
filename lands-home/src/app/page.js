"use client";
import React from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import HeroSection from "./component/HeroSection";
import AboutUs from "./about/page";
import Services from "./services/page"
import FloatingChat from "./component/FloatingChat";

export default function Home() {
  return (
    <>
      <Navbar/>
      <HeroSection />
      <FloatingChat />
      <Footer />
    
    </>
  );
}






