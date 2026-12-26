import React from "react";
import { Link } from "react-router-dom";

const CategoryCard = (props) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img
          src={props.image}
          alt={props.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-black opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {props.name}
        </h3>
        <p className="text-gray-600 text-sm">{props.description}</p>
      </div>
    </div>
  );
};
export default CategoryCard;
