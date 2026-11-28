import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCleanAluminiumExtrusion() {
  return (
    <ProductTemplate
      title="Clean Aluminium Extrusion Scrap"
      image="/fargomeridian.com/assets/external/asset-189.jpg"
      description="We offer Clean Aluminium Extrusion Scrap in 6063, 6061 & other Mix grades."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-062.jpg"
          alt="Clean Aluminium 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-040.jpg"
          alt="Clean Aluminium 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}