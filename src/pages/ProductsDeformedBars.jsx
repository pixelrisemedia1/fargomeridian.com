import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsDeformedBars() {
  const specifications = {
    "Sizes (Dia in mm):": "6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 30, 32 …… 48, 50 etc.",
    "Grade & Standard:": "As per customer's requirement"
  };

  return (
    <ProductTemplate
      title="Deformed Bars"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-81-600x497.jpg"
      description="DEFORMED BARS: Deformed bar is usually formed from carbon steel, and is given ridges for better mechanical anchoring reinforced concrete."
      specifications={specifications}
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-5.jpg"
          alt="Deformed Bars 2"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1-16.jpg"
          alt="Deformed Bars 3"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}