import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCoal() {
  return (
    <ProductTemplate
      title="Coal"
      image="/fargomeridian.com/assets/external/asset-201.jpg"
      description="We can supply Thermal Coal and Coking Coal of different grades. We can also supply high quality Coking Coke suitable for steel manufacturing."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-108.png"
          alt="Coking Coal"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-109.jpg"
          alt="Coking Coke"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}