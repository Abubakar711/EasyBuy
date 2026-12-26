import React from "react";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex gap-5 min-h-[70vh]">
      <AdminSidebar />
      <div>{children}</div>
    </div>
  );
};

export default AdminLayout;
