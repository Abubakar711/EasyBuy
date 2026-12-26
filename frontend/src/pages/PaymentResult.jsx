import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useCart } from "../context/CartContext";
import { baseUrl, formatPrice } from "../helper/helper.js";

const PaymentResult = () => {
  const [searchParams] = useSearchParams();
  const tracker = searchParams.get("tracker");
  const { token } = useSelector((state) => state.auth);
  const { clearCart } = useCart();
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (!tracker) {
      setError("The Safepay return link is missing its payment tracker.");
      return undefined;
    }

    let isMounted = true;
    let timer;
    let attempts = 0;

    const checkStatus = async () => {
      try {
        const response = await axios.get(
          `${baseUrl}/api/payment-status/${encodeURIComponent(tracker)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const currentPayment = response.data?.data;
        if (!currentPayment?.status) {
          throw new Error("The payment status response was invalid.");
        }

        if (!isMounted) return;
        setPayment(currentPayment);
        if (currentPayment.status === "completed") {
          clearCart();
          return;
        }
        if (["failed", "refunded", "refund_pending"].includes(currentPayment.status)) {
          return;
        }

        attempts += 1;
        if (attempts >= 30) {
          setTimedOut(true);
          return;
        }
        timer = setTimeout(checkStatus, 2000);
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError.response?.data?.message ||
              requestError.message ||
              "We couldn't check the payment status."
          );
        }
      }
    };

    checkStatus();
    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [tracker, token, clearCart]);

  const isComplete = payment?.status === "completed";
  const needsSupport = payment?.status === "refund_pending";

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
        Safepay sandbox
      </p>
      <h1 className="mt-3 text-3xl font-black text-slate-900">
        {isComplete
          ? "Order placed"
          : needsSupport
            ? "Order needs attention"
            : "Checking payment"}
      </h1>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-rose-800">
          {error}
        </p>
      ) : isComplete ? (
        <>
          <p role="status" className="mt-4 text-slate-600">
            Safepay confirmed {formatPrice(payment.amount)} and your order is placed.
          </p>
          <Link
            to="/order"
            className="mt-6 inline-flex rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white hover:bg-emerald-800"
          >
            View your orders
          </Link>
        </>
      ) : needsSupport ? (
        <p role="alert" className="mt-4 text-slate-600">
          The sandbox payment completed, but the order could not be finalized.
          Contact support before trying checkout again.
        </p>
      ) : (
        <p role="status" className="mt-4 text-slate-600">
          We’re waiting for Safepay’s server confirmation. Your cart has not been
          cleared.
          {timedOut && " This is taking longer than expected; you can check your orders later."}
        </p>
      )}

      {!isComplete && (
        <Link
          to="/order"
          className="mt-6 inline-flex rounded-xl border border-slate-300 px-5 py-3 font-bold text-slate-700 hover:border-emerald-700 hover:text-emerald-800"
        >
          Go to order history
        </Link>
      )}
    </section>
  );
};

export default PaymentResult;
