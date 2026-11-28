import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsGalvanizedCoils() {
  return (
    <ProductTemplate
      title="Galvanized Coils"
      image="https://pmisg.com/wp-content/uploads/2016/09/1.-2-600x468.jpg"
      description="Galvanized Coils"
    >
      <div className="mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2.-2.jpg"
          alt="Galvanized Coils 2"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}