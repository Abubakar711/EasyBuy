import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import { baseUrl } from "../helper/helper";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [categoriesError, setCategoriesError] = useState("");

  useEffect(() => {
    let isMounted = true;

    axios
      .get(`${baseUrl}/api/products`)
      .then(({ data }) => {
        if (isMounted) setProducts(Array.isArray(data?.data) ? data.data : []);
      })
      .catch(() => {
        if (isMounted) setProductsError("We couldn't load products. Please try again.");
      })
      .finally(() => {
        if (isMounted) setProductsLoading(false);
      });

    axios
      .get(`${baseUrl}/api/categories`)
      .then(({ data }) => {
        if (isMounted) setCategories(Array.isArray(data?.data) ? data.data : []);
      })
      .catch(() => {
        if (isMounted) setCategoriesError("We couldn't load categories right now.");
      })
      .finally(() => {
        if (isMounted) setCategoriesLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const featuredProducts = products
    .filter((product) => product.isActive !== false)
    .slice(0, 8);

  return (
    <div className="space-y-16">
      <Banner />
      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Find your game</p>
            <h2 className="mt-2 text-3xl font-black text-slate-900">Shop by sport</h2>
          </div>
          <Link to="/categories" className="text-sm font-bold text-emerald-800 hover:underline">All categories →</Link>
        </div>
        {categoriesError ? (
          <p role="alert" className="rounded-xl bg-rose-50 p-4 text-rose-800">{categoriesError}</p>
        ) : categoriesLoading ? (
          <p className="text-slate-500">Loading categories…</p>
        ) : categories.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((category) => (
              <CategoryCard key={category._id} {...category} />
            ))}
          </div>
        ) : (
          <p className="text-slate-500">Categories will appear here when they are added.</p>
        )}
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Ready for the next play</p>
            <h2 className="mt-2 text-3xl font-black text-slate-900">Popular sports gear</h2>
          </div>
          <Link to="/products" className="text-sm font-bold text-emerald-800 hover:underline">View all products →</Link>
        </div>
        {productsError ? (
          <p role="alert" className="rounded-xl bg-rose-50 p-4 text-rose-800">{productsError}</p>
        ) : productsLoading ? (
          <p className="text-slate-500">Loading products…</p>
        ) : featuredProducts.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} {...product} />
            ))}
          </div>
        ) : (
          <p className="text-slate-500">No products are available yet.</p>
        )}
      </section>
    </div>
  );
};

export default Home;
