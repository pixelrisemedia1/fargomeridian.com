import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsShreddedScrap() {
  return (
    <ProductTemplate
      title="Shredded Scrap/Ball Mill Scrap"
      image="/fargomeridian.com/assets/external/asset-177.jpg"
    >
      <div className="grid grid-cols-3 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-073.jpg"
          alt="Shredded Scrap 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-034.jpg"
          alt="Shredded Scrap 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-091.jpg"
          alt="Shredded Scrap 4"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}