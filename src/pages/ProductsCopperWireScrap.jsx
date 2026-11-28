import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCopperWireScrap() {
  return (
    <ProductTemplate
      title="Copper Wire Scrap"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-88-600x497.jpg"
      description="We offer Copper Wire Scrap of various grades, namely Shine Mill Berry, No. 2 Copper Wire Scrap, No. 3 Copper Wire Scrap."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1-21.jpg"
          alt="Copper Wire Scrap 2"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-10.jpg"
          alt="Copper Wire Scrap 3"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}