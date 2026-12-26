import React from "react";
import { Link } from "react-router-dom";

const BrandsCard = (props) => {
  return (
    <div className="rounded-lg overflow-hidden shadow-md  cursor-pointer">
      <img
        src={props?.image}
        alt={props?.name}
        className="w-full h-48 object-scale-down"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{props?.name}</h2>
        <p className="text-gray-600">{props?.description}</p>
      </div>
    </div>
  );
};

export default BrandsCard;
