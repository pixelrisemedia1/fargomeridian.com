import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsBrassCopperMix() {
  return (
    <ProductTemplate
      title="Brass & Copper Mix Scrap"
      image="/fargomeridian.com/assets/external/asset-183.jpg"
      description="We offer Brass & Copper Mix Scrap in various proportions."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-035.jpg"
          alt="Brass Copper Mix 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-074.jpg"
          alt="Brass Copper Mix 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}