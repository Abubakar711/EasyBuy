import React from "react";
import { useCart } from "../context/CartContext";
import { formatPrice, getImageUrl } from "./../helper/helper";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { product1 } from "../assets/assests";

const Cart = () => {
  const navigate = useNavigate();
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
    <section className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Your picks</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900">Shopping cart</h1>
        </div>
        {cart.length > 0 && (
          <button
            onClick={handleClearCart}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-700"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
          <p className="text-lg font-bold text-slate-800">Your cart is empty.</p>
          <p className="mt-2 text-sm text-slate-500">Browse the collection and add something you like.</p>
          <Link to="/products" className="mt-5 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700">
            Explore products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={getImageUrl(Array.isArray(item.image) ? item.image[0] : item.image) || product1}
                  alt={item.name}
                  onError={(event) => {
                    event.currentTarget.src = product1;
                  }}
                  className="h-20 w-20 rounded-xl bg-slate-50 object-contain p-2"
                />
                <div>
                  <h2 className="font-bold text-slate-900">{item.name}</h2>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                    <span>{formatPrice(item.price)}</span>
                    <div className="flex items-center rounded-lg border border-slate-200">
                      <button
                        onClick={() => handleDecrease(item._id)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="px-3 py-1 hover:text-emerald-700"
                      >
                        −
                      </button>
                      <span className="px-3">{item.qty}</span>
                      <button
                        onClick={() => handleIncrease(item._id)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="px-3 py-1 hover:text-emerald-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <p className="font-bold text-slate-900">{formatPrice(item.price * item.qty)}</p>
                <button
                  onClick={() => handleRemove(item._id)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between border-t border-slate-200 pt-5">
            <h2 className="text-xl font-bold text-slate-900">Subtotal</h2>
            <span className="text-xl font-black text-slate-900">{formatPrice(total)}</span>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="w-full rounded-xl bg-emerald-700 px-6 py-3 font-bold text-white transition hover:bg-emerald-800 sm:w-auto"
          >
            Proceed to checkout
          </button>
        </div>
      )}
    </section>
  );
};

export default Cart;
