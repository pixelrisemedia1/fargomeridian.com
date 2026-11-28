import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsElectroGalvanizedCoils() {
  return (
    <ProductTemplate
      title="Electro Galvanized Coils"
      image="https://pmisg.com/wp-content/uploads/2016/09/EG-coil-cover.1-1-600x559.jpg"
      description="Electro-Galvanized Coils/ EG Coils"
    >
      <div className="mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/EG-coil-open.jpg"
          alt="EG Coils Open"
          className="w-48 h-48 object-contain rounded-lg shadow-md"
        />
      </div>
    </ProductTemplate>
  );
}