import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsGalvanizedCoils() {
  return (
    <ProductTemplate
      title="Galvanized Coils"
      image="/fargomeridian.com/assets/external/asset-057.jpg"
      description="Galvanized Coils"
    >
      <div className="mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-077.jpg"
          alt="Galvanized Coils 2"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}