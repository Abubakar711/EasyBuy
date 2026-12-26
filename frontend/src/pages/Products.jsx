import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { baseUrl } from "../helper/helper";

const Products = () => {
  const [getProducts, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${baseUrl}/api/products`);
      setProducts(response?.data?.data);
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      console.log("err ", err?.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      {isLoading ? (
        "Loading..."
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {getProducts?.map((val, i) => (
            <ProductCard key={i} {...val} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
