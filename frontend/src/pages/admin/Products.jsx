import React, { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../../helper/helper.js";
import { getProductAction } from "../../redux/products/productActions.js";
import { useDispatch, useSelector } from "react-redux";

const Products = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { loading, products } = useSelector((state) => state.products);

  // eslint-disable-next-line no-unused-vars
  // const fetchProducts = async () => {
  //   try {
  //     const response = await axios.get(`${baseUrl}/api/products`);
  //     // console.log(response);
  //     setProducts(response.data?.data || []);
  //   } catch (err) {
  //     console.error(
  //       "Error fetching products:",
  //       err.response?.data || err.message
  //     );
  //   }
  // };

  useEffect(() => {
    dispatch(getProductAction());
  }, []);

  const deleteHandler = async (id) => {
    try {
      await axios.delete(`${baseUrl}/api/product/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // const fetchProduct = products?.filter((val) => val?._id !== id);
      // // setProducts(fetchProduct);
    } catch (err) {
      console.log(err.message);
    }
  };

  const createHandler = () => {
    navigate("/admin/products/create");
  };

  const editHandler = (id) => {
    navigate(`/admin/products/${id}`);
  };
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <span className="text-2xl font-semibold mb-4 text-gray-700">
          Products
        </span>
        <button
          onClick={createHandler}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition"
        >
          Add Product
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left border-b">Image</th>
              <th className="py-3 px-4 text-left border-b">Name</th>
              <th className="py-3 px-4 text-left border-b">Description</th>
              <th className="py-3 px-4 text-left border-b">Price</th>
              <th className="py-3 px-4 text-left border-b">Stock</th>
              <th className="py-4 px-6 text-left border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? "Loading..."
              : products?.map((val, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="py-3 px-4 border-b">
                      <img
                        key={index}
                        src={`${baseUrl}/${val.image[0]}`}
                        alt={val?.name}
                        className="w-full h-20 object-contain mb-3"
                      />
                    </td>
                    <td className="py-3 px-4 border-b">{val.name}</td>
                    <td className="py-3 px-4 border-b">{val.description}</td>
                    <td className="py-3 px-4 border-b">{val.price}</td>
                    <td className="py-3 px-4 border-b">{val?.stock}</td>
                    <td className="py-4 px-6 border-b">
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

export default Products;
