import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCRPunching() {
  return (
    <ProductTemplate
      title="CR Punching Scrap"
      image="/fargomeridian.com/assets/external/asset-194.jpg"
      description="CR Punching Scrap suitable for SG & Grey Iron casting foundries. Supplied form: Loose."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-104.jpg"
          alt="CR Punching 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-105.jpg"
          alt="CR Punching 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}