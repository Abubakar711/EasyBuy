import React from "react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { formatPrice, getImageUrl } from "../helper/helper";
import { product1 } from "../assets/assests";

const ProductCard = (props) => {
  const { addToCart } = useCart();
  const image = Array.isArray(props.image) ? props.image[0] : props.image;
  const categories = Array.isArray(props.categoryId)
    ? props.categoryId
    : [props.categoryId];

  const handleAddToCart = () => {
    const result = addToCart(props);
    if (result.success) toast.success(result.message);
    else toast.error(result.message);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${props._id}`} className="block overflow-hidden bg-slate-50">
        <img
          src={getImageUrl(image) || product1}
          alt={props.name}
          onError={(event) => {
            event.currentTarget.src = product1;
          }}
          className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex flex-wrap gap-2">
          {categories.filter(Boolean).slice(0, 2).map((category) => (
            <span
              key={category._id || category}
              className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800"
            >
              {category.name || "Shop"}
            </span>
          ))}
        </div>
        <Link to={`/product/${props._id}`} className="text-lg font-bold text-slate-900 hover:text-emerald-700">
          {props.name}
        </Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">
          {props.description}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-lg font-extrabold text-slate-900">
            {formatPrice(props.price)}
          </span>
          <span className={`text-xs font-semibold ${props.stock > 0 ? "text-emerald-700" : "text-rose-600"}`}>
            {props.stock > 0 ? `${props.stock} in stock` : "Out of stock"}
          </span>
        </div>
        <button
          type="button"
          disabled={props.stock <= 0}
          onClick={handleAddToCart}
          className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {props.stock > 0 ? "Add to cart" : "Out of stock"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
