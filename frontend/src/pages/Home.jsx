import React from "react";
import Banner from "../components/Banner";
import Card from "../components/Card";
import { products } from "../assets/static/static";

const Home = () => {
  return (
    <div>
      <Banner />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products?.map((val, i) => (
          <Card key={i} {...val} />
        ))}
      </div>
    </div>
  );
};

export default Home;
