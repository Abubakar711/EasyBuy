import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { baseUrl, formatPrice, getImageUrl } from "../helper/helper";
import { toast } from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { product1 } from "../assets/assests";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError("");
    setProduct(null);
    setQuantity(1);

    axios
      .get(`${baseUrl}/api/product/${id}`)
      .then(({ data }) => {
        if (!isMounted) return;
        const loadedProduct = data?.data;
        setProduct(loadedProduct || null);
        setSelectedImage(
          Array.isArray(loadedProduct?.image) && loadedProduct.image.length
            ? getImageUrl(loadedProduct.image[0])
            : product1
        );
      })
      .catch(() => {
        if (isMounted) setError("This product couldn't be loaded. It may have been removed.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <p className="py-20 text-center text-slate-500">Loading product…</p>;
  }

  if (error || !product) {
    return (
      <div role="alert" className="mx-auto max-w-2xl rounded-2xl bg-rose-50 p-8 text-center text-rose-800">
        {error || "Product not found."}
      </div>
    );
  }

  const images = Array.isArray(product.image) ? product.image : [];
  const available = product.stock > 0 && product.isActive !== false;

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
      <div>
        <img
          src={selectedImage || product1}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.src = product1;
          }}
          className="h-[360px] w-full rounded-2xl bg-slate-50 object-contain p-6 sm:h-[460px]"
        />
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((image, index) => (
            <img
              key={image}
              src={getImageUrl(image)}
              alt={`${product.name}, image ${index + 1}`}
              onClick={() => setSelectedImage(getImageUrl(image))}
              onError={(event) => {
                event.currentTarget.src = product1;
              }}
              className={`h-20 w-20 cursor-pointer rounded-xl border bg-slate-50 object-contain p-1 ${
                selectedImage === getImageUrl(image) ? "border-emerald-600" : "border-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">Easybuy collection</p>
        <h1 className="mb-4 mt-3 text-3xl font-black text-slate-900 sm:text-4xl">{product.name}</h1>
        <p className="mb-5 text-2xl font-extrabold text-slate-900">{formatPrice(product.price)}</p>
        <p className="mb-6 text-base leading-7 text-slate-600">
          {product.description}
        </p>
        <p className={`mb-5 text-sm font-semibold ${available ? "text-emerald-700" : "text-rose-600"}`}>
          {available ? `${product.stock} available` : "Currently unavailable"}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {available && (
            <div className="flex items-center rounded-xl border border-slate-200">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="px-4 py-3 font-bold text-slate-700 hover:text-emerald-700"
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              >
                −
              </button>
              <span className="min-w-12 border-x border-slate-200 px-3 py-3 text-center font-semibold">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="px-4 py-3 font-bold text-slate-700 hover:text-emerald-700"
                onClick={() => setQuantity((current) => Math.min(product.stock, current + 1))}
              >
                +
              </button>
            </div>
          )}
          <button
            type="button"
            disabled={!available}
            onClick={() => {
              const result = addToCart(product, quantity);
              if (result.success) toast.success(result.message);
              else toast.error(result.message);
            }}
            className="rounded-xl bg-slate-900 px-7 py-3 font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
