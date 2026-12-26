import React from "react";
import { brands } from "../assets/static/static";
import BrandsCard from "../components/BrandsCard";

const Brands = () => {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {brands?.map((val, i) => (
          <BrandsCard key={i} {...val} />
        ))}
      </div>
    </div>
  );
};

export default Brands;
