import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { baseUrl } from "../helper/helper";
import { toast } from "react-hot-toast";
import { useCart } from "../context/CartContext";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImg, setSelectedImg] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const getProduct = async () => {
    const response = await axios.get(`${baseUrl}/api/product/${id}`);
    const p = response?.data?.data;
    setProduct(p);

    if (p?.image?.length > 0) {
      setSelectedImg(`${baseUrl}/${p.image[0]}`);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  if (!product)
    return <div className="text-center py-20 text-lg">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10 font-sans">
      <div>
        <img
          src={selectedImg}
          alt={product.name}
          className="w-full h-[450px] object-cover rounded-xl border"
        />

        <div className="flex gap-3 mt-4">
          {product.image?.map((img, index) => (
            <img
              key={index}
              src={`${baseUrl}/${img}`}
              alt="thumb"
              className={`w-20 h-20 object-cover rounded-lg border cursor-pointer 
                ${
                  selectedImg === `${baseUrl}/${img}`
                    ? "border-black"
                    : "border-gray-300"
                }`}
              onClick={() => setSelectedImg(`${baseUrl}/${img}`)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <h2 className="text-3xl font-semibold mb-4">{product.name}</h2>

        <p className="text-red-600 text-2xl font-bold mb-4">${product.price}</p>

        <p className="text-gray-700 text-base leading-relaxed mb-4">
          {product.description}
        </p>

        <p className="text-sm text-gray-600 mb-2">
          <span className="font-medium">Stock:</span>{" "}
          {product.stock > 0 ? product.stock : "Out of Stock"}
        </p>

        <div className="flex items-center gap-4 mt-4">
          {product.stock > 0 && (
            <div className="flex items-center border rounded-lg">
              <button
                className="px-3 py-2 text-lg font-bold cursor-pointer"
                onClick={() =>
                  setQuantity(quantity > 1 ? quantity - 1 : quantity)
                }
              >
                −
              </button>

              <span className="px-4 py-2 text-lg font-medium border-x">
                {quantity}
              </span>

              <button
                className="px-3 py-2 text-lg font-bold cursor-pointer"
                onClick={() =>
                  setQuantity(
                    quantity < product.stock ? quantity + 1 : quantity
                  )
                }
              >
                +
              </button>
            </div>
          )}
          <button
            disabled={product.stock <= 0}
            onClick={() => {
              if (product.stock > 0) {
                const res = addToCart(product, quantity);

                if (res.success) toast.success(res.message);
                else toast.error(res.message);
              }
            }}
            className={`px-6 py-3 rounded-lg text-lg cursor-pointer transition-all ${
              product.stock > 0
                ? "bg-black text-white hover:bg-gray-800"
                : "bg-gray-400 text-gray-700 cursor-not-allowed"
            }`}
          >
            {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
