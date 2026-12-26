import React from "react";
import { Link } from "react-router-dom";

const Card = (props) => {
  return (
    <Link
      to={`/product/${props?._id}`}
      className="rounded-lg overflow-hidden shadow-md  cursor-pointer"
    >
      <img
        src={props?.image?.[0]}
        alt={props?.name}
        className="w-full h-48 object-scale-down"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{props?.name}</h2>
        <p className="text-gray-600">{props?.description}</p>
        <span className="block mt-2 text-xl font-bold">PRK {props?.price}</span>
      </div>
    </Link>
  );
};

export default Card;
