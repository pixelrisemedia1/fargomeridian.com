import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsGalvannealCoils() {
  return (
    <ProductTemplate
      title="Galvanneal Coils"
      image="https://pmisg.com/wp-content/uploads/2016/09/2.-3-600x442.jpg"
      description="Galvannealed Coils/ GL Coils."
    >
      <div className="mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1.-3.jpg"
          alt="Galvanneal Coils 2"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}