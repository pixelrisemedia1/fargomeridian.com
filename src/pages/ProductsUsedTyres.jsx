import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsUsedTyres() {
  return (
    <ProductTemplate
      title="Used Tyres"
      image="/fargomeridian.com/assets/external/asset-052.jpg"
      description="We can supply Used Tyres Scrap from various sources, which can be reused & recycled with Pyrolysis process & Shredding method."
    >
      <div className="grid grid-cols-3 gap-4 mt-8">
        <img src="/fargomeridian.com/assets/external/asset-081.jpg" alt="Used Tyres 2" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-093.jpg" alt="Used Tyres 3" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-094.jpg" alt="Used Tyres 4" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-095.jpg" alt="Used Tyres 5" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-096.jpg" alt="Used Tyres 6" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
      </div>
    </ProductTemplate>
  );
}