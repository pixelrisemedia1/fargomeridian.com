import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCoal() {
  return (
    <ProductTemplate
      title="Coal"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-98-600x497.jpg"
      description="We can supply Thermal Coal and Coking Coal of different grades. We can also supply high quality Coking Coke suitable for steel manufacturing."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/Coking-Coal.png"
          alt="Coking Coal"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/Coking-Coke.jpg"
          alt="Coking Coke"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}