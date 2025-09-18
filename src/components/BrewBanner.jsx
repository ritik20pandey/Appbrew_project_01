import React from "react";

const AppbrewCard = () => {
  return (
    <div className="flex relative h-[70vh] justify-center mt-200 ">
      <div
        className="relative screen w-4/5 h-[50vh] rounded-2xl shadow-lg flex items-center justify-center text-center p-8"
        style={{
          backgroundImage: `url('https://assets.partnerpage.io/Appbrew/banner%201200px%201.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-transparent bg-opacity-50 p-6 rounded-xl text-white">
          <h1 className="text-3xl font-bold mb-4">
            Explore Appbrew Integrations
          </h1>
          <p className="text-lg">
            Appbrew effortlessly integrates with your favorite <br /> Shopify
            apps to create delightful mobile experiences & <br /> boost
            performance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppbrewCard;
