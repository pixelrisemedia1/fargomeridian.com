import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsGalvalumeCoils() {
  return (
    <ProductTemplate
      title="Galvalume Coils"
      image="/fargomeridian.com/assets/external/asset-054.jpg"
      description="Galvalume Coils"
    >
      <div className="mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-076.jpg"
          alt="Galvalume Coils 2"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}