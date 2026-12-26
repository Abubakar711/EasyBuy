import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { baseUrl } from "../helper/helper";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError("");

    axios
      .get(`${baseUrl}/api/products`)
      .then(({ data }) => {
        if (isMounted) setProducts(Array.isArray(data?.data) ? data.data : []);
      })
      .catch(() => {
        if (isMounted) setError("Products couldn't be loaded. Check your connection and try again.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    axios
      .get(`${baseUrl}/api/categories`)
      .then(({ data }) => {
        if (isMounted) setCategories(Array.isArray(data?.data) ? data.data : []);
      })
      .catch(() => {
        if (isMounted) setCategories([]);
      });

    return () => {
      isMounted = false;
    };
  }, [reload]);

  const selectedCategory = searchParams.get("category") || "";
  const filteredProducts = useMemo(() => {
    const query = (searchParams.get("q") || "").trim().toLowerCase();
    const matchingProducts = products.filter((product) => {
      if (product.isActive === false) return false;

      const productCategories = Array.isArray(product.categoryId)
        ? product.categoryId
        : [product.categoryId];
      const matchesCategory =
        !selectedCategory ||
        productCategories.some(
          (category) => String(category?._id || category) === selectedCategory
        );
      const searchableText = [
        product.name,
        product.description,
        ...productCategories.map((category) => category?.name || ""),
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });

    if (sort === "price-low") {
      return [...matchingProducts].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-high") {
      return [...matchingProducts].sort((a, b) => b.price - a.price);
    }
    if (sort === "name") {
      return [...matchingProducts].sort((a, b) => a.name.localeCompare(b.name));
    }
    return matchingProducts;
  }, [products, searchParams, selectedCategory, sort]);

  const submitSearch = (event) => {
    event.preventDefault();
    const nextParams = new URLSearchParams(searchParams);
    if (search.trim()) nextParams.set("q", search.trim());
    else nextParams.delete("q");
    setSearchParams(nextParams);
  };

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">The Easybuy sports collection</p>
        <h1 className="mt-2 text-4xl font-black text-slate-900">Gear for every game</h1>
        <p className="mt-2 text-slate-600">Explore equipment for the sports you love and the training that gets you there.</p>
      </div>

      <div className="mb-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_auto]">
        <form onSubmit={submitSearch} className="flex gap-2">
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <input
            id="product-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by product or category"
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-600"
          />
          <button type="submit" className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700">
            Search
          </button>
        </form>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <span className="sr-only">Filter by category</span>
          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(event) => {
              const nextParams = new URLSearchParams(searchParams);
              if (event.target.value) nextParams.set("category", event.target.value);
              else nextParams.delete("category");
              setSearchParams(nextParams);
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 md:w-48"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>{category.name}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <span className="sr-only">Sort products</span>
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 md:w-48"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>

      {loading ? (
        <p className="py-12 text-center text-slate-500">Loading products…</p>
      ) : error ? (
        <div role="alert" className="rounded-2xl bg-rose-50 p-6 text-center text-rose-800">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setReload((value) => value + 1)}
            className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-sm font-bold text-white"
          >
            Try again
          </button>
        </div>
      ) : filteredProducts.length ? (
        <>
          <p className="mb-4 text-sm text-slate-500">{filteredProducts.length} products</p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} {...product} />
            ))}
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center">
          <p className="text-lg font-bold text-slate-800">No products match your search.</p>
          <p className="mt-2 text-sm text-slate-500">Try a different search or category.</p>
        </div>
      )}
    </section>
  );
};

export default Products;
