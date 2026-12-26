import React from "react";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../assets/static/static";

const Categories = () => {
  return (
    <div>
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories?.map((val, i) => (
            <CategoryCard key={i} {...val} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
