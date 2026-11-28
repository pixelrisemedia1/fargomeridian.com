import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCleanAluminiumExtrusion() {
  return (
    <ProductTemplate
      title="Clean Aluminium Extrusion Scrap"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-89-600x497.jpg"
      description="We offer Clean Aluminium Extrusion Scrap in 6063, 6061 & other Mix grades."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-11.jpg"
          alt="Clean Aluminium 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1-22.jpg"
          alt="Clean Aluminium 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}