import React, { useEffect, useState } from "react";
import axios from "axios";
import CategoryCard from "../components/CategoryCard";
import { baseUrl } from "../helper/helper";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    axios
      .get(`${baseUrl}/api/categories`)
      .then(({ data }) => {
        if (isMounted) setCategories(Array.isArray(data?.data) ? data.data : []);
      })
      .catch(() => {
        if (isMounted) setError("Categories couldn't be loaded. Please check that the API is available.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Find your game</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Shop by sport</h1>
        <p className="mt-2 text-slate-600">Choose a sport to find equipment for practice, play, and competition.</p>
      </div>
      {loading ? (
        <p className="py-12 text-center text-slate-500">Loading categories…</p>
      ) : error ? (
        <p role="alert" className="rounded-xl bg-rose-50 p-5 text-rose-800">{error}</p>
      ) : categories.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category._id} {...category} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-600">
          No categories have been added yet.
        </p>
      )}
    </section>
  );
};

export default Categories;
