import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsSoftCommodities() {
  return (
    <ProductTemplate
      title="Soft Commodities"
      image="/fargomeridian.com/assets/external/asset-195.jpg"
    >
      <div className="mt-8">
        <ul className="list-disc list-inside text-gray-700 space-y-2 text-lg">
          <li>SOYA BEAN</li>
          <li>WHITE PEAS</li>
          <li>CUMIN SEEDS</li>
          <li>ALMONDS</li>
        </ul>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <img src="/fargomeridian.com/assets/external/asset-210.jpg" alt="Soya Bean" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-168.jpg" alt="White Peas" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-110.jpg" alt="Cumin Seeds" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-097.jpg" alt="Almonds" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
      </div>
    </ProductTemplate>
  );
}