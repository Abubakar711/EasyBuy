import React from "react";
import { useCart } from "../context/CartContext";
import { baseUrl } from "./../helper/helper";
import toast from "react-hot-toast";
import { Navigate, useNavigate } from "react-router-dom";


const Cart = () => {
  const Navigate = useNavigate();
  const { cart, removeFromCart, clearCart, increaseQty, decreaseQty } =
    useCart();

  const handleRemove = (id) => {
    const res = removeFromCart(id);
    if (res.success) toast.success(res.message);
  };
  const handleClearCart = () => {
    const res = clearCart();
    if (res.success) toast.success(res.message);
  };

  const handleIncrease = (id) => {
    const res = increaseQty(id);
    res.success ? toast.success(res.message) : toast.error(res.message);
  };

  const handleDecrease = (id) => {
    const res = decreaseQty(id);
    res.success ? toast.success(res.message) : toast.error(res.message);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="max-w-4xl mx-auto p-6 mb-5">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold mb-6 flex">Shopping Cart</h1>
        {cart.length > 0 && (
          <button
            onClick={handleClearCart}
            className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 cursor-pointer"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between bg-white p-4 shadow rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={`${baseUrl}/` + item.image[0]}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <div className="text-gray-500 flex items-center space-x-2">
                    <span>${item.price.toFixed(2)}</span>
                    <div className="flex items-center border rounded">
                      <button
                        onClick={() => handleDecrease(item._id)}
                        className="px-2 bg-gray-200 hover:bg-gray-300 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="px-3">{item.qty}</span>
                      <button
                        onClick={() => handleIncrease(item._id)}
                        className="px-2 bg-gray-200 hover:bg-gray-300 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <p className="font-bold">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
                <button
                  onClick={() => handleRemove(item._id)}
                  className="bg-red-500 text-white px-3 cursor-pointer py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center border-t pt-4">
            <h2 className="text-xl font-bold">Total:</h2>
            <span className="text-xl font-bold">${total.toFixed(2)}</span>
          </div>

          <button
              onClick={() => Navigate("/checkout")}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Proceed to Checkout
            </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
