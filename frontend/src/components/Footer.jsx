import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-16 bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <NavLink to="/" className="text-2xl font-black tracking-tight">easy<span className="text-emerald-400">buy</span></NavLink>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
            Game-ready sports equipment for practice, match day, and every play in between.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300" aria-label="Footer navigation">
          <NavLink to="/" className="hover:text-white">Home</NavLink>
          <NavLink to="/products" className="hover:text-white">Products</NavLink>
          <NavLink to="/categories" className="hover:text-white">Categories</NavLink>
          <NavLink to="/cart" className="hover:text-white">Cart</NavLink>
        </nav>
      </div>
      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Easybuy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
