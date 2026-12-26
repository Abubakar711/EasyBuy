import React from "react";
import { IoCart } from "react-icons/io5";
import { NavLink, useNavigate } from "react-router-dom";
import { logo } from "../assets/assests";
import { useDispatch, useSelector } from "react-redux";
import { logoutAction } from "../redux/auth/authAction";

const Navbar = () => {
  const dispatch = useDispatch();

  const { token } = useSelector((state) => state.auth);

  const navigate = useNavigate();

  const logoutHandler = () => {
    dispatch(
      logoutAction(() => {
        navigate("/login");
      })
    );
  };

  return (
    <div className="flex justify-between items-center mb-6">
      <NavLink to="/" className="font-semibold">
        <img src={logo} alt="Easybuy Logo" className="w-40" />
      </NavLink>
      <div className="hidden sm:flex gap-4">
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
        <NavLink to="/admin/users" className="font-semibold">
          Admin
        </NavLink>
      </div>

      <div className="flex gap-4 items-center">
        <NavLink to="/cart">
          <IoCart className="text-xl" />
        </NavLink>
        {token ? (
          <button
            onClick={logoutHandler}
            className="font-semibold cursor-pointer"
          >
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="font-semibold">
            Login
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
