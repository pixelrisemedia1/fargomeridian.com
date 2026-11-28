import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsIronOreFines() {
  return (
    <ProductTemplate
      title="Iron Ore Fines"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-96.jpg"
      description="We have consistent supply, both from Traditional & Non Traditional sources for Iron Ore Fines in size 0-10mm and in various Fe contents from Fe:56% to Fe:66%."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1-27.jpg"
          alt="Iron Ore Fines 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-16.jpg"
          alt="Iron Ore Fines 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}