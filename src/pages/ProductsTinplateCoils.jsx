import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsTinplateCoils() {
  return (
    <ProductTemplate
      title="Tinplate Coils"
      image="/fargomeridian.com/assets/external/asset-060.jpg"
      description="Tinplate Coils."
    >
      <div className="mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-080.jpg"
          alt="Tinplate Coils 2"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}