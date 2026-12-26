import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import { useState } from "react";
import PaymentForm from "./PaymentForm";
import { STRIPE_PUBLISHABLE_KEY } from "../helper/helper.js";

const Checkout = () => {
  const { cart, clearCart } = useCart();
  console.log(STRIPE_PUBLISHABLE_KEY);
  const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      products: cart.map((item) => ({
        productId: item._id,
        quantity: item.qty,
      })),
      totalAmount,
    };

    console.log("Order Submitted:", orderData);

    toast.success("Order placed successfully!");
    clearCart();
  };

  return (
    <>
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        <form className="space-y-6 bg-white shadow p-6 rounded-lg">
          <div>
            <label className="block font-medium mb-1">Products</label>
            <div className="border rounded p-3 bg-gray-50">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between py-2 border-b last:border-b-0"
                >
                  <span>
                    {item.name} (x{item.qty})
                  </span>
                  <span>${(item.price * item.qty)}</span>
                </div>
              ))}

              {cart.length === 0 && (
                <p className="text-gray-500">No items in cart</p>
              )}
            </div>
          </div>
          <div>
            <label className="block font-medium mb-1">Total Amount</label>
            <input
              value={totalAmount}
              readOnly
              className="w-full border p-2 rounded bg-gray-100"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowPaymentModal(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Place Order
          </button>
        </form>
      </div>
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-lg shadow-xl w-[400px] relative">
            <button
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <Elements stripe={stripePromise}>
              <PaymentForm
                totalAmount={totalAmount}
                closeModal={() => setShowPaymentModal(false)}
                afterSuccess={() => {
                  handleSubmit();
                }}
              />
            </Elements>
          </div>

        </div>
      )}
    </>
  );
};

export default Checkout;
