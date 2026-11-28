import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsElectroGalvanizedCoils() {
  return (
    <ProductTemplate
      title="Electro Galvanized Coils"
      image="/fargomeridian.com/assets/external/asset-125.jpg"
      description="Electro-Galvanized Coils/ EG Coils"
    >
      <div className="mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-126.jpg"
          alt="EG Coils Open"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}