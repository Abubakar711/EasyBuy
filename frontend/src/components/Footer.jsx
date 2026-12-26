import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Footer = () => {
  const { token } = useSelector((state) => state.auth);

  return (
    <div className="bg-green-800 text-white mt-1 flex flex-col gap-5 justify-center p-10">
      {token && (
        <div className="flex justify-evenly items-center flex-col sm:flex-row">
          <div className="flex flex-col gap-4">
            <NavLink to="/" className="font-semibold">
              Home
            </NavLink>
            <NavLink to="/products" className="font-semibold">
              Products
            </NavLink>
            <NavLink to="/categories" className="font-semibold">
              Categories
            </NavLink>
            <NavLink to="/brands" className="font-semibold">
              Brands
            </NavLink>
          </div>

          <div className="flex flex-col gap-4">
            <NavLink to="/" className="font-semibold">
              Home
            </NavLink>
            <NavLink to="/products" className="font-semibold">
              Products
            </NavLink>
            <NavLink to="/categories" className="font-semibold">
              Categories
            </NavLink>
            <NavLink to="/brands" className="font-semibold">
              Brands
            </NavLink>
          </div>

          <div className="flex flex-col gap-4">
            <NavLink to="/" className="font-semibold">
              Home
            </NavLink>
            <NavLink to="/products" className="font-semibold">
              Products
            </NavLink>
            <NavLink to="/categories" className="font-semibold">
              Categories
            </NavLink>
            <NavLink to="/brands" className="font-semibold">
              Brands
            </NavLink>
          </div>
        </div>
      )}
      <div className="text-center mt-10">&copy; Easybuy 2025</div>
    </div>
  );
};

export default Footer;
