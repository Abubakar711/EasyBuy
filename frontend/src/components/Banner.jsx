import React from "react";
import { Link } from "react-router-dom";
import { banner1 } from "../assets/assests";

const Banner = () => {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-slate-900">
      <img
        src={banner1}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-900/10" />
      <div className="max-w-2xl px-6 py-20 text-white sm:px-12 sm:py-28">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">Easybuy sports</p>
        <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">Gear up. Get out there.</h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-slate-200 sm:text-lg">
          From cricket and football to court sports and training, find the gear for your next game.
        </p>
        <Link
          to="/products"
          className="mt-8 inline-flex rounded-xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-emerald-300"
        >
          Shop sports gear
        </Link>
      </div>
    </section>
  );
};

export default Banner;
