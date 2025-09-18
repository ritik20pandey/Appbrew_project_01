// src/components/Card.js

import React from "react";

const Card = ({ data }) => {
  // This is the special "Get Matched" card
  if (data.id === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 text-start flex flex-col justify-between transition-transform hover:scale-105 duration-30  items-center min-h-32">
        <div>
          <h4 className="font-bold text-lg mb-2">{data.title}</h4>
          <p className="text-gray-700 text-sm">{data.description}</p>
        </div>
        <button className="w-full bg-purple-600 text-white font-semibold py-2 rounded-md transition-colors hover:bg-purple-700 mt-4">
          Get matched
        </button>
      </div>
    );
  }

  // This is the standard card layout for all other cards
  return (
    <a
      href={data.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col justify-between bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden p-6 text-center transition-transform hover:scale-105 duration-200 min-h-32"
    >
      <div>
        {data.logo && (
          <div className="w-30 h-20 mx-auto mb-4">
            <img
              src={data.logo}
              alt={`${data.title} logo`}
              className="w-full h-full -mt-5 object-contain"
            />
          </div>
        )}
        <h4
          // The titleClasses property from your data is now used here
          className={`mb-1 overflow-hidden text-start whitespace-nowrap text-ellipsis -mt-5 -ml-25 ${data.titleClasses}`}
        >
          {data.title}
        </h4>
        <p className="text-gray-500 text-sm mb-2">{data.subtitle}</p>
      </div>
      <p
        className="text-gray-700 text-sm text-start"
        style={{
          display: "-webkit-box",
          WebkitBoxOrient: "vertical",
          WebkitLineClamp: 4,
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {data.description}
      </p>
    </a>
  );
};

export default Card;
