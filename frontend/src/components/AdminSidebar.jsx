import React from "react";
import { NavLink } from "react-router-dom";

const sidebarLinks = [
  { name: "Users", path: "/admin/users" },
  { name: "Products", path: "/admin/products" },
];

const AdminSidebar = () => {
  return (
    <div className="w-50 px-7 py-5 bg-green-800 text-white">
      <div className="flex flex-col gap-5">
        {sidebarLinks?.map((val, i) => (
          <NavLink key={i} to={val?.path} className="font-semibold">
            {val?.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default AdminSidebar;
