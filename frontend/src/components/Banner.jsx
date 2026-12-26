import React from "react";
import { banner1 } from "../assets/assests";

const Banner = () => {
  return (
    <div className="w-full rounded-lg overflow-hidden bg-gray-300 flex items-center justify-center mb-6 relative">
      <img
        src={banner1}
        alt="Easybuy"
        className=" w-full aspect-[2/1] object-bottom object-cover blur-[3px]"
      />

      <h1 className="absolute text-white text-2xl sm:text-4xl font-bold animate-bounce">
        Welcome to Easybuy
      </h1>
    </div>
  );
};

export default Banner;
