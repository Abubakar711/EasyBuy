import React from "react";
import { Route, Routes } from "react-router-dom";
import Users from "./Users";
import Products from "./Products";
import UserForm from "./UserForm";
import ProductForm from "./ProductForm";

const Admin = () => {
  return (
    <div>
      <Routes>
        <Route path="/users">
            <Route index element={<Users />} />
            <Route path="create" element={<UserForm />} />
            <Route path=":id" element={<UserForm />} />
        </Route>
        <Route path="/products">
            <Route index element={<Products />} />
            <Route path="create" element={<ProductForm />} />
            <Route path=":id" element={<ProductForm />} />
        </Route>
      </Routes>
    </div>
  );
};

export default Admin;
