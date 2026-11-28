import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsIronOreLumps() {
  return (
    <ProductTemplate
      title="Iron Ore Lumps"
      image="/fargomeridian.com/assets/external/asset-199.jpg"
      description="We have consistent supply, both from Traditional & Non Traditional sources for Iron Ore Lumps in Size 10 to 50mm or in size as required by buyer and in various Fe contents from Fe:56% to Fe:66%."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-064.jpg"
          alt="Iron Ore Lumps 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-044.jpg"
          alt="Iron Ore Lumps 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}