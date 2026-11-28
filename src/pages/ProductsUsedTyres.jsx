import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsUsedTyres() {
  return (
    <ProductTemplate
      title="Used Tyres"
      image="https://pmisg.com/wp-content/uploads/2016/09/1-6-600x576.jpg"
      description="We can supply Used Tyres Scrap from various sources, which can be reused & recycled with Pyrolysis process & Shredding method."
    >
      <div className="grid grid-cols-3 gap-4 mt-8">
        <img src="https://pmisg.com/wp-content/uploads/2016/09/2.-5.jpg" alt="Used Tyres 2" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/3.-1.jpg" alt="Used Tyres 3" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/4..jpg" alt="Used Tyres 4" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/5..jpg" alt="Used Tyres 5" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/6.-1.jpg" alt="Used Tyres 6" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
      </div>
    </ProductTemplate>
  );
}