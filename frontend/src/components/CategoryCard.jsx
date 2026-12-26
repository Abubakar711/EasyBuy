import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { getImageUrl } from "../helper/helper";
import { banner1 } from "../assets/assests";

const CategoryCard = (props) => {
  return (
    <Link
      to={`/products?category=${props._id}`}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
    >
      <div className="relative h-44 overflow-hidden bg-slate-100">
        <img
          src={getImageUrl(props.image) || banner1}
          alt=""
          onError={(event) => {
            event.currentTarget.src = banner1;
          }}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
        <h3 className="absolute bottom-4 left-5 text-2xl font-black text-white">
          {props.name}
        </h3>
      </div>
      <div className="flex items-start justify-between gap-4 p-5">
        <p className="line-clamp-2 text-sm leading-6 text-slate-600">
          {props.description}
        </p>
        <FiArrowUpRight className="mt-1 shrink-0 text-slate-400 transition group-hover:text-emerald-700" size={22} aria-hidden="true" />
      </div>
    </Link>
  );
};
export default CategoryCard;
