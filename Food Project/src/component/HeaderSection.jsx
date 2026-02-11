import React from "react";

const HeaderSection = () => {
  return (
    <div className="relative w-full h-64 overflow-hidden">

      {/* Background Image (blurred) */}
      <img
        src="https://tse1.mm.bing.net/th/id/OIP.jxyVc3Z6IZynkVaNsf0v-wHaE8?pid=Api&P=0&h=180"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover blur-sm"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text content (NOT blurred) */}
      <div className="relative flex items-center justify-center h-full">
        <h1 className="text-white text-4xl font-bold">
          Delicious Food 🍕
        </h1>
      </div>

    </div>
  );
};

export default HeaderSection;
