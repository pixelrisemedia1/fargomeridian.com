import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsGalvalumeCoils() {
  return (
    <ProductTemplate
      title="Galvalume Coils"
      image="https://pmisg.com/wp-content/uploads/2016/09/1.-1.jpg"
      description="Galvalume Coils"
    >
      <div className="mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2.-1.jpg"
          alt="Galvalume Coils 2"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}