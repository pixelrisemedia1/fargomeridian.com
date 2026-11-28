import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsUBCScrap() {
  return (
    <ProductTemplate
      title="UBC Scrap"
      image="/fargomeridian.com/assets/external/asset-185.jpg"
      description="We offer UBC Scrap in Hard Pressed Bundle form."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-038.jpg"
          alt="UBC Scrap 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-075.jpg"
          alt="UBC Scrap 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}