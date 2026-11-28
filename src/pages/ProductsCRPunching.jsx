import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCRPunching() {
  return (
    <ProductTemplate
      title="CR Punching Scrap"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-92-600x497.jpg"
      description="CR Punching Scrap suitable for SG & Grey Iron casting foundries. Supplied form: Loose."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/CR-Scrap-Loose.1.jpg"
          alt="CR Punching 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/CR-Scrap-Loose.2.jpg"
          alt="CR Punching 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}