import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsGranules() {
  return (
    <ProductTemplate
      title="Granules"
      image="/fargomeridian.com/assets/external/asset-197.jpg"
      description="Secondary Plastic Granules produced from various types of secondary/scrap plastic material."
    >
      <div className="grid grid-cols-3 gap-4 mt-8">
        <img src="/fargomeridian.com/assets/external/asset-111.jpg" alt="Granules 2" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-112.jpg" alt="Granules 3" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-113.jpg" alt="Granules 4" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-114.jpg" alt="Granules 5" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-115.jpg" alt="Granules 6" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-116.jpg" alt="Granules 7" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-117.jpg" alt="Granules 8" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-118.jpg" alt="Granules 9" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="/fargomeridian.com/assets/external/asset-119.jpg" alt="Granules 10" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
      </div>
    </ProductTemplate>
  );
}