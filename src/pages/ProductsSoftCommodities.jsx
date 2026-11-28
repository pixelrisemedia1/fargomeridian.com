import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsSoftCommodities() {
  return (
    <ProductTemplate
      title="Soft Commodities"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-93.jpg"
    >
      <div className="mt-8">
        <ul className="list-disc list-inside text-gray-700 space-y-2 text-lg">
          <li>SOYA BEAN</li>
          <li>WHITE PEAS</li>
          <li>CUMIN SEEDS</li>
          <li>ALMONDS</li>
        </ul>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <img src="https://pmisg.com/wp-content/uploads/2016/09/soyabean.jpg" alt="Soya Bean" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/White-Peas.jpg" alt="White Peas" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/Cumin-Seeds.jpg" alt="Cumin Seeds" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/Almonds.jpg" alt="Almonds" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
      </div>
    </ProductTemplate>
  );
}