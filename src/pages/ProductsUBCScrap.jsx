import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsUBCScrap() {
  return (
    <ProductTemplate
      title="UBC Scrap"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-87-600x497.jpg"
      description="We offer UBC Scrap in Hard Pressed Bundle form."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1-20.jpg"
          alt="UBC Scrap 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-9.jpg"
          alt="UBC Scrap 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}