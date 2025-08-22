import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function AboutUs() {
    return (
        <>
        <Navbar />
      <div className="px-8 md:px-10 ">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="mb-8">Land and Homes</p>
  
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission */}
          <div className="border rounded-lg p-6">
            <h2 className="font-bold  mb-2">Our Mission</h2>
            <p>
              To create exceptional web experiences using cutting-edge
              technologies.
            </p>
          </div>
  
          {/* Vision */}
          <div className="border rounded-lg p-6 ">
            <h2 className="font-bold  mb-2">Our Vision</h2>
            <p>
              To revolutionize web development through innovation and best
              practices.
            </p>
          </div>
        </div>
      </div>
      <Footer />
      </>
    );
  }
  