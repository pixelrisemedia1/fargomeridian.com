import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsProcessedSkull() {
  return (
    <ProductTemplate
      title="Processed Skull"
      image="https://pmisg.com/wp-content/uploads/2016/09/IMG_9925-1-600x600.jpg"
      description="Processed Skull generated from residues of EAF furnace in Fe 70% – 90% are supplied."
    >
      <div className="mt-8">
        <h3 className="text-xl font-bold text-[#3a3a3a] mb-4">Size:</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>0mm – 10mm approx.</li>
          <li>10mm – 30mm approx.</li>
          <li>30mm – 75mm approx.</li>
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-17.jpg"
          alt="Processed Skull 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/3-2.jpg"
          alt="Processed Skull 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}