// src/FeatureHeader.js
import React, { forwardRef } from "react";

const FeatureHeader = forwardRef(({ style }, ref) => {
  return (
    <div
      ref={ref}
      className="w-full h-[40vh] flex flex-col justify-center items-center text-center p-8 bg-gray-100"
      style={style}
    >
      {/* Badge */}
      <div className="inline-flex items-center  px-4 py-2 mb-4 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-4 h-4 mr-2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
          />
        </svg>
        Features
      </div>

      {/* Main Title */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-tight">
        The most powerful sales channel <br />
        <em className="font-serif italic text-gray-700">for your DTC brand</em>
      </h1>
    </div>
  );
});

export default FeatureHeader;
