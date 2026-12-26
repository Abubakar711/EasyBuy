import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../helper/helper.js";
import PaymentForm from "./PaymentForm";

const Checkout = () => {
  const { cart } = useCart();
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section className="mx-auto max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
        Almost there
      </p>
      <h1 className="mt-2 text-4xl font-black text-slate-900">Checkout</h1>

      {cart.length ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Order summary</h2>
          <div className="mt-4 divide-y divide-slate-100">
            {cart.map((item) => (
              <div key={item._id} className="flex justify-between gap-4 py-3 text-sm">
                <span className="text-slate-600">
                  {item.name} × {item.qty}
                </span>
                <span className="font-semibold text-slate-900">
                  {formatPrice(item.price * item.qty)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-lg font-black">
            <span>Estimated total</span>
            <span>{formatPrice(totalAmount)}</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            The server checks current prices and stock before confirming the amount.
            Your cart stays saved if payment or order placement fails.
          </p>
          <PaymentForm />
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
          <p className="text-slate-600">Your cart is empty.</p>
          <Link
            to="/products"
            className="mt-4 inline-flex rounded-xl bg-slate-900 px-5 py-3 font-bold text-white hover:bg-emerald-700"
          >
            Explore products
          </Link>
        </div>
      )}
    </section>
  );
};

export default Checkout;
