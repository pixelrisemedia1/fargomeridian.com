import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCopperWireScrap() {
  return (
    <ProductTemplate
      title="Copper Wire Scrap"
      image="/fargomeridian.com/assets/external/asset-187.jpg"
      description="We offer Copper Wire Scrap of various grades, namely Shine Mill Berry, No. 2 Copper Wire Scrap, No. 3 Copper Wire Scrap."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-039.jpg"
          alt="Copper Wire Scrap 2"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-061.jpg"
          alt="Copper Wire Scrap 3"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}