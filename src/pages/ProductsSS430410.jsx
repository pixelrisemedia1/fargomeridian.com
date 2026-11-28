import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsSS430410() {
  return (
    <ProductTemplate
      title="SS 430 and SS 410"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-90-600x497.jpg"
      description="We offer uniform quality Stainless Steel scrap of 430 grade in bundle form which are used by Steel Mills & Foundries. We can also supply SS Scrap in 410 grade. Supplied in bundle or loose form."
    >
      <div className="mt-8">
        <h3 className="text-xl font-bold text-[#3a3a3a] mb-4">Standard Bundle Size:</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>300x300x300mm</li>
          <li>600x600x600mm</li>
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1-23.jpg"
          alt="SS 430/410 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-12.jpg"
          alt="SS 430/410 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}