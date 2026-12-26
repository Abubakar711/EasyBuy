import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { baseUrl } from "../../helper/helper.js";

const ProductForm = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const params = useParams();

  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingIndex, setDeletingIndex] = useState(null);

  const [values, setValues] = useState({
    name: "",
    description: "",
    categoryId: "",
    price: "",
    stock: "",
    isActive: "",
  });

  const getCategories = async () => {
    try {
      const response = await axios.get(`${baseUrl}/api/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(response?.data?.data || []);
    } catch (err) {
      console.log("Failed to fetch categories:", err.message);
    }
  };

  const getProductData = async () => {
    try {
      const response = await axios.get(`${baseUrl}/api/product/${params?.id}`);
      const data = response?.data?.data;

      if (!data) return;

      setValues({
        name: data.name || "",
        description: data.description || "",
        categoryId: data.categoryId || "",
        price: data.price || "",
        stock: data.stock || "",
        isActive: data.isActive || "",
      });

      if (data.image?.length > 0) {
        const existingImages = data.image.map((img) => `${baseUrl}/${img}`);
        setPreviewImages(existingImages);
      }
    } catch (err) {
      console.log("Error fetching product:", err.message);
    }
  };

  useEffect(() => {
    getCategories();
    if (params?.id) {
      getProductData();
    }

    return () => {
      previewImages.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [params?.id]);

  const onFileChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);

    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewImages((prev) => [...prev, ...previews]);
  };

  const removeImage = async (imgPath, index) => {
    try {
      setDeletingIndex(index);

      if (params?.id && !imgPath.startsWith("blob:")) {
        const imageRelativePath = imgPath.replace(`${baseUrl}/`, ""); 
        const response = await axios.delete(`${baseUrl}/api/product/${params.id}/images`,
          {
            headers: { Authorization: `Bearer ${token}` },
            data: { images: [imageRelativePath] },
          }
        );

        if (response?.data?.status) {
          console.log("Image deleted successfully");
        } else {
          console.warn("Failed to delete image:", response?.data?.message);
        }
      }

      setPreviewImages((prev) => prev.filter((_, i) => i !== index));
      setImages((prev) => prev.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Error deleting image:", error);
    } finally {
      setDeletingIndex(null);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("description", values.description);
      formData.append("categoryId", values.categoryId);
      formData.append("price", values.price);
      formData.append("stock", values.stock);
      formData.append("isActive", values.isActive);

      if (images.length > 0) {
        for (let i = 0; i < images.length; i++) {
          formData.append("images", images[i]);
        }
      }

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };

      let response;
      if (params?.id) {
        response = await axios.put(`${baseUrl}/api/product/${params.id}`, formData, { headers });
      } else {
        response = await axios.post(`${baseUrl}/api/product`, formData, { headers });
      }

      if (response?.data?.status) {
        navigate("/admin/products");
      } else {
        console.log("Something went wrong!");
      }
    } catch (err) {
      console.error("Error submitting product:", err);
    } finally {
      setLoading(false);
    }
  };

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen flex justify-center items-start p-10">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-lg p-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800">
            {params?.id ? "Edit Product" : "Create Product"}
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
              name="description"
              type="text"
              value={values?.description}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Category</label>
            <select
              name="categoryId"
              value={values.categoryId}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Price</label>
            <input
              name="price"
              type="number"
              value={values?.price}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Stock</label>
            <input
              name="stock"
              type="number"
              value={values?.stock}
              onChange={onChangeHandler}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
                Active
            </label>
            <input
                name="isActive"
                type="text"
                value={values?.isActive}
                onChange={onChangeHandler}
                className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm font-medium mb-2 text-gray-700">Images</label>
            <input
              type="file"
              name="images"
              multiple
              onChange={onFileChange}
              className="w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            {previewImages.length > 0 && (
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {previewImages.map((src, index) => (
                  <div
                    key={index}
                    className="relative border rounded-lg overflow-hidden shadow-sm"
                  >
                    <img
                      src={src}
                      alt={`preview-${index}`}
                      className="w-full h-32 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(src, index)}
                      disabled={deletingIndex === index}
                      className={`absolute top-1 right-1 rounded-full w-7 h-7 flex items-center justify-center text-white ${
                        deletingIndex === index
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-red-500 hover:bg-red-600"
                      }`}
                    >
                      {deletingIndex === index ? "..." : "✕"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="col-span-1 md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-medium text-white transition ${
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {loading ? "Processing..." : params?.id ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
