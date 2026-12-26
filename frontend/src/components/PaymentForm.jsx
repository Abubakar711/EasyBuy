import React, { useState } from "react";
import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { baseUrl } from "../helper/helper";
import toast from "react-hot-toast";

const PaymentForm = ({ closeModal }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!stripe || !elements) return;

    try {
      const { data } = await axios.post(
        `${baseUrl}/api/create-payment-intent`,
        { amount: totalAmount * 100 }
      );

      const clientSecret = data.clientSecret;

      const cardElement = elements.getElement(CardNumberElement);

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (result.error) {
        toast.error(result.error.message);
        setLoading(false);
        return;
      }

      if (result.paymentIntent.status === "succeeded") {

        clearCart();
        closeModal();
        toast.success("Payment Successful & Order Placed!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Payment failed");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold mb-4 text-center">
        Payment Details
      </h2>
      <div className="text-center font-semibold text-lg mb-4">
        Total Amount: <span className="text-green-600">${totalAmount.toFixed(2)}</span>
      </div>
      <label className="font-medium">Card Number</label>
      <div className="border rounded p-3 mb-4">
        <CardNumberElement />
      </div>
      <label className="font-medium">Expiry Date</label>
      <div className="border rounded p-3 mb-4">
        <CardExpiryElement />
      </div>
      <label className="font-medium">CVV</label>
      <div className="border rounded p-3 mb-4">
        <CardCvcElement />
      </div>
      <button
        disabled={loading}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        {loading ? "Processing..." : `Pay $${totalAmount.toFixed(2)}`}
      </button>
    </form>
  );
};

export default PaymentForm;
