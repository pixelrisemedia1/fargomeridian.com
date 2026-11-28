import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsTinplateCoils() {
  return (
    <ProductTemplate
      title="Tinplate Coils"
      image="https://pmisg.com/wp-content/uploads/2016/09/1.-4-600x500.jpg"
      description="Tinplate Coils."
    >
      <div className="mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2.-4.jpg"
          alt="Tinplate Coils 2"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}