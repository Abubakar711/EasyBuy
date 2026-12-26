import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../../helper/helper.js";
import { useDispatch, useSelector } from "react-redux";
import { GetUserAction } from "../../redux/users/userActions.js";

const Users = () => {
  const token = localStorage.getItem("token");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(GetUserAction());
  }, []);

  const deleteHandler = async (id) => {
    try {
      await axios.delete(`${baseUrl}/api/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const fetchUser = users?.filter((val) => val?._id !== id);
      setUsers(fetchUser);
    } catch (err) {
      console.log(err.message);
    }
  };

  const createHandler = () => {
    navigate("/admin/users/create");
  };
  const editHandler = (id) => {
    navigate(`/admin/users/${id}`);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <span className="text-2xl font-semibold mb-4 text-gray-700">
          User Data
        </span>
        <button
          onClick={createHandler}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition"
        >
          Add User
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="py-3 px-4 text-left border-b">Image</th>
              <th className="py-3 px-4 text-left border-b">Name</th>
              <th className="py-3 px-4 text-left border-b">Email</th>
              <th className="py-3 px-4 text-left border-b">Phone</th>
              <th className="py-3 px-4 text-left border-b">Role</th>
              <th className="py-4 px-6 text-left border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? "Loading..."
              : users?.map((val, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="py-3 px-4 border-b">
                      <img
                        key={index}
                        src={`${baseUrl}/${val.image}`}
                        alt={val?.name}
                        className="w-full h-20 object-contain mb-3"
                      />
                    </td>
                    <td className="py-3 px-4 border-b">{val.name}</td>
                    <td className="py-3 px-4 border-b">{val.email}</td>
                    <td className="py-3 px-4 border-b">{val.phone}</td>
                    <td className="py-3 px-4 border-b">{val.role}</td>
                    <td className="py-3 px-4 border-b">
                      <div className="flex justify-center items-center gap-2">
                        <button
                          onClick={() => editHandler(val?._id)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition"
                        >
                          Edit
                        </button>{" "}
                        <button
                          onClick={() => deleteHandler(val._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
