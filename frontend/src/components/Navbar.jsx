import React from "react";
import { IoCart } from "react-icons/io5";
import { FiMenu, FiSearch, FiX } from "react-icons/fi";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { logo } from "../assets/assests";
import { useDispatch, useSelector } from "react-redux";
import { logoutAction } from "../redux/auth/authAction";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const Navbar = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();
  const itemCount = cart.reduce((count, item) => count + item.qty, 0);

  const logoutHandler = () => {
    dispatch(
      logoutAction(() => {
        setMenuOpen(false);
        navigate("/login");
      })
    );
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
    setMenuOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition hover:text-emerald-700 ${
      isActive ? "text-emerald-800" : "text-slate-600"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="shrink-0" aria-label="Easybuy home">
          <img src={logo} alt="Easybuy" className="w-32 sm:w-36" />
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/products" className={linkClass}>Products</NavLink>
          <NavLink to="/categories" className={linkClass}>Categories</NavLink>
          <NavLink to="/admin/users" className={linkClass}>Admin</NavLink>
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden max-w-sm flex-1 lg:flex">
          <label htmlFor="site-search" className="sr-only">Search products</label>
          <div className="flex w-full items-center rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-emerald-600">
            <FiSearch aria-hidden="true" className="text-slate-400" />
            <input
              id="site-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              className="w-full bg-transparent px-2 py-2 text-sm outline-none"
            />
          </div>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-4 lg:ml-0">
          <NavLink
            to="/cart"
            aria-label={`Shopping cart, ${itemCount} items`}
            className="relative rounded-xl p-2 text-xl text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
          >
            <IoCart aria-hidden="true" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-emerald-600 px-1 text-center text-xs font-bold leading-5 text-white">
                {itemCount}
              </span>
            )}
          </NavLink>
          {token ? (
            <button onClick={logoutHandler} className="hidden text-sm font-bold text-slate-600 hover:text-emerald-700 sm:block">
              Logout
            </button>
          ) : (
            <div className="hidden items-center gap-4 sm:flex">
              <NavLink to="/login" className="text-sm font-bold text-slate-600 hover:text-emerald-700">
                Login
              </NavLink>
              <NavLink to="/signup" className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700">
                Sign up
              </NavLink>
            </div>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-lg p-2 text-xl text-slate-700 hover:bg-slate-100 md:hidden"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <form onSubmit={submitSearch} className="mb-4 flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
            <FiSearch aria-hidden="true" className="text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="w-full bg-transparent px-2 py-3 text-sm outline-none"
            />
            <button type="submit" className="text-sm font-bold text-emerald-800">Search</button>
          </form>
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            <NavLink to="/" end className={linkClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/products" className={linkClass} onClick={() => setMenuOpen(false)}>Products</NavLink>
            <NavLink to="/categories" className={linkClass} onClick={() => setMenuOpen(false)}>Categories</NavLink>
            <NavLink to="/admin/users" className={linkClass} onClick={() => setMenuOpen(false)}>Admin</NavLink>
            {token ? (
              <button onClick={logoutHandler} className="self-start text-sm font-semibold text-slate-600">Logout</button>
            ) : (
              <>
                <NavLink to="/login" className={linkClass} onClick={() => setMenuOpen(false)}>Login</NavLink>
                <NavLink to="/signup" className={linkClass} onClick={() => setMenuOpen(false)}>Create an account</NavLink>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
