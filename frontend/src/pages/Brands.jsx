import React from "react";
import { Link } from "react-router-dom";

const Brands = () => {
  return (
    <section className="mx-auto max-w-2xl py-16 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Coming soon</p>
      <h1 className="mt-3 text-4xl font-black text-slate-900">Brands</h1>
      <p className="mt-4 leading-7 text-slate-600">
        Brand browsing will be available once the backend exposes a brands endpoint.
      </p>
      <div className="mt-7">
        <Link to="/products" className="inline-flex rounded-xl bg-slate-900 px-5 py-3 font-bold text-white hover:bg-emerald-700">
          Browse products
        </Link>
      </div>
    </section>
  );
};

export default Brands;
