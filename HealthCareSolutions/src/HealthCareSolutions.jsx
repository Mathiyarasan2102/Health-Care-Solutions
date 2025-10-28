import React from "react";

import image from "./assets/image.png"

const HealthCareSolutions = () => {
  return (
    <div className="relative flex flex-col md:flex-row min-h-screen bg-pink-50">
      {/* Let's Chat button - Fixed Top Right */}
      <div className="absolute top-6 right-8 z-10">
        <button className="bg-indigo-600 text-white rounded-full px-4 py-2 text-sm font-medium shadow-lg hover:bg-indigo-700 transition flex items-center gap-2">
          <span>Let Chat..!</span>
          <span className="text-lg">💬</span>
        </button>
      </div>

      {/* Left Section - Single composite image */}
      <div className="md:w-1/2 flex flex-col justify-center items-center pt-8 md:pt-0">
        <img
          src={image}
          alt="Healthcare Professionals group composite"
          className="rounded-xl object-cover w-full md:w-3/4 h-auto shadow-lg"
        />
      </div>

      {/* Right Section - Text Content */}
      <div className="md:w-1/2 flex flex-col justify-center bg-pink-100 px-8 py-12 relative">
        <div className="mb-4 flex items-center gap-2">
          <span className="text-xl text-indigo-500 font-semibold">ABOUT US</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Affordable Health Care Solutions
        </h1>
        <p className="text-gray-700 mb-4 text-base md:text-lg">
          At TVASTErgen, we specialize in early detection of liver-related cancers and disorders using advanced biomarker technology. Our mission is to make early and accurate diagnosis accessible, empowering clinicians and patients to take control before symptoms escalate.
        </p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-pink-500">🍃</span>
            <span className="text-gray-700">Medical Professionals</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-pink-500">🍃</span>
            <span className="text-gray-700">Facilities and Equipment</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-pink-500">🍃</span>
            <span className="text-gray-700">Emergency Care</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-pink-500">🍃</span>
            <span className="text-gray-700">Medical Consulting</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-pink-500">🍃</span>
            <span className="text-gray-700">Services Offered</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-pink-500">🍃</span>
            <span className="text-gray-700">Specializations</span>
          </div>
        </div>
        {/* More About us button: Small and aligned left */}
        <div className="flex justify-start">
          <button className="bg-indigo-800 text-white rounded-full px-4 py-2 font-semibold shadow hover:bg-indigo-900 transition text-sm flex items-center gap-2">
            <span>More About us</span>
            <span className="text-base">➡️</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HealthCareSolutions;
