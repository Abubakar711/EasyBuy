import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { baseUrl, formatPrice } from "../helper/helper.js";

const Order = () => {
  const { token } = useSelector((state) => state.auth);
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    axios
      .get(`${baseUrl}/api/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(({ data }) => {
        if (isMounted) setOrders(Array.isArray(data?.data) ? data.data : []);
      })
      .catch((requestError) => {
        if (isMounted) {
          setError(
            requestError.response?.data?.message || "Your orders couldn't be loaded."
          );
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  return (
    <section className="mx-auto max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
        Order history
      </p>
      <h1 className="mt-3 text-4xl font-black text-slate-900">Your orders</h1>

      {location.state?.orderId && (
        <p role="status" className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
          Order placed successfully. Order #{location.state.orderId.slice(-8)}.
        </p>
      )}

      {loading ? (
        <p className="py-12 text-center text-slate-500">Loading your orders…</p>
      ) : error ? (
        <p role="alert" className="mt-6 rounded-xl bg-rose-50 p-4 text-rose-800">
          {error}
        </p>
      ) : orders.length ? (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article
              key={order._id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Order #{order._id.slice(-8)}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold capitalize text-emerald-800">
                  Paid · {order.status}
                </span>
              </div>
              <ul className="divide-y divide-slate-100">
                {order.products.map((item) => (
                  <li key={item._id} className="flex justify-between gap-4 py-3 text-sm">
                    <span className="text-slate-600">
                      {item.productName} × {item.quantity}
                    </span>
                    <span className="font-semibold text-slate-900">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between border-t border-slate-200 pt-4 font-bold text-slate-900">
                <span>Total paid</span>
                <span>{formatPrice(order.totalAmount)}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
          <p className="text-slate-600">No paid orders yet.</p>
          <Link
            to="/products"
            className="mt-4 inline-flex rounded-xl bg-slate-900 px-5 py-3 font-bold text-white hover:bg-emerald-700"
          >
            Explore sports gear
          </Link>
        </div>
      )}
    </section>
  );
};

export default Order;
