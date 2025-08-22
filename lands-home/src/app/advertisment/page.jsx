import React from "react";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";

const styles = {
  container: {
    background: "-webkit-linear-gradient(#004347 23%, #b9dfee)",
    width: "95vw",
    height: "80vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "55px", 
    overflow: "hidden",
  },
    text: {
    color: "black",
    backgroundColor: "rgb(213, 226, 227)",
    padding: "1rem 2rem",
    borderRadius: "15px",
    fontSize: "3.5rem",
    fontWeight: "bold",
    textShadow: "0 0 5px rgba(0,0,0,0.2)",
    letterSpacing : "2px",
    whiteSpace: "nowrap",   // ✅ keeps text + emoji on same line
  },

};


export default function Advertisement() {
    return (
        <>
        <Navbar />
        <div className="pl-10">
      <div style={styles.container}>
        <h1 style={styles.text} className="bounce flex items-center gap-">
          Coming Soon 🚀
        </h1>
  
        <style>
          {`
            @keyframes bounce {
              0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
              }
              40% {
                transform: translateY(-30px);
              }
              60% {
                transform: translateY(-15px);
              }
            }
            .bounce {
              animation: bounce 2s infinite;
            }
          `}
        </style>
      </div>
      </div>
      <Footer />
      </>
    );
  }