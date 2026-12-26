import { useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useCart } from "../context/CartContext";
import { baseUrl, formatPrice } from "../helper/helper.js";

const PaymentForm = () => {
  const { cart } = useCart();
  const { token } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const estimatedTotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const startCheckout = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(
        `${baseUrl}/api/create-checkout-session`,
        {
          items: cart.map((item) => ({
            productId: item._id,
            quantity: item.qty,
          })),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const checkoutUrl = response.data?.data?.checkoutUrl;
      if (typeof checkoutUrl !== "string" || !checkoutUrl.startsWith("https://")) {
        throw new Error("Safepay returned an invalid checkout link.");
      }

      window.location.assign(checkoutUrl);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.message ||
          "Checkout could not be started. Your cart has been saved."
      );
      setLoading(false);
    }
  };

  return (
    <div className="mt-6 border-t border-slate-200 pt-6">
      <h2 className="text-lg font-bold text-slate-900">Safepay sandbox checkout</h2>
      <p className="mt-1 text-sm leading-6 text-slate-500">
        You’ll finish checkout on Safepay’s hosted page. Easybuy is configured for
        sandbox only, so this cannot charge a live account.
      </p>
      <p className="mt-4 text-sm font-semibold text-slate-700">
        Estimated total: {formatPrice(estimatedTotal)}
      </p>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={startCheckout}
        disabled={loading || cart.length === 0}
        className="mt-5 w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Preparing sandbox checkout…" : "Continue to Safepay"}
      </button>
    </div>
  );
};

export default PaymentForm;
