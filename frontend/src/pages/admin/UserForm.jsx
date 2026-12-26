import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { baseUrl } from "../../helper/helper.js";

const UserForm = () => {
  const token = localStorage.getItem("token");

  const navigate = useNavigate();
  const params = useParams();

  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const getUserData = async () => {
    try {
      const response = await axios.get(`${baseUrl}/api/user/${params?.id}`, {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });

      setValues({
        name: response?.data?.data?.name,
        email: response?.data?.data?.email,
        phone: response?.data?.data?.phone,
        address: response?.data?.data?.address,
      });
    } catch (err) {
      console.log(err?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    if (params?.id) {
      getUserData();
    }
  }, [params?.id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (params?.id) {
      try {
        const response = await axios.put(`${baseUrl}/api/user/${params?.id}`, values, {
            headers: {
              Authorization: `Bearer ${token}`, 
            },
          });

        if (response?.data?.status) {
          navigate("/admin/users");
        } else {
          console.log("something went wrong!");
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      try {
        const response = await axios.post(`${baseUrl}/api/user`, values, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response?.data?.status) {
          navigate("/admin/users");
        } else {
          console.log("something went wrong!");
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setValues({ ...values, [name]: value });
  };

  return (
  <div className="flex-1 bg-gray-50 min-h-screen flex justify-center items-start p-10">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-lg p-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800">
            {params?.id ? "Edit User" : "Create User"}
          </h2>
        </div>

        <form onSubmit={submitHandler} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Name</label>
            <input
              name="name"
              type="text"
              value={values?.name}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Description</label>
            <input
              name="email"
              type="text"
              value={values?.email}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

        <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Phone</label>
            <input
              name="phone"
              type="number"
              value={values?.phone}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Address</label>
            <input
              name="address"
              type="text"
              value={values?.address}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
                Role
            </label>
            <select
              name="role"
              value={values.role}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700 transition"
        >
          {params?.id ? "Update" : "Create"}
        </button>
      </form>
    </div>
  </div>
  );
};

export default UserForm;
