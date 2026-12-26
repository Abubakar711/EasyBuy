import React from "react";
import { Link } from "react-router-dom";
import { baseUrl } from "../helper/helper";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "pink", borderRadius: "12px",marginRight: "9px" }}
      onClick={onClick}
    />
  );
}

function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "pink", borderRadius: "12px",marginLeft: "9px" }}
      onClick={onClick}
    />
  );
}
const ProductCard = (props) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2500,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };

  return (
    <Link
      to={`/product/${props?._id}`}
      className="rounded-lg overflow-hidden shadow-md  cursor-pointer"
    >
      <div className="border rounded-lg shadow p-4 bg-white">
        <Slider {...settings}>
          {props?.image?.map((val, index) => (
            <img
              key={index}
              src={`${baseUrl}/public/${val}`}
              alt={props?.name}
              className="w-full h-40 object-contain mb-3"
            />
          ))}
        </Slider>

        <h3 className="text-lg font-bold">{props?.name}</h3>
        <p className="text-sm text-gray-600">{props?.description}</p>
        <p className="mt-2 text-blue-600 font-semibold">PKR {props?.price}</p>
        {/* <p className="text-sm text-gray-500">Brand: {props?.brand.name}</p> */}
        <p className="text-sm text-gray-500">
          Stock: {props?.stock > 0 ? props?.stock : "Out of stock"}
        </p>

        <div>
          {props.categoryId?.map((val, index) => (
            <span className="bg-pink-300 px-2 py-0.5 rounded" key={index}>
              {val?.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
