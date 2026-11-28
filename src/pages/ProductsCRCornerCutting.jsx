import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCRCornerCutting() {
  return (
    <ProductTemplate
      title="CR Corner Cutting Scrap"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-91-600x497.jpg"
      description="Best grade pure CR scrap (with Low Manganese) for SG Iron & high quality casting foundries. Free from zinc coating, oil, dirt, rust & non-ferrous metals. Supplied in Loose form, Packed in Bundles & Hard Pressed Bundles."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/CR-Corner-Cutting.jpg"
          alt="CR Corner Cutting 2"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/P1090845.jpg"
          alt="CR Corner Cutting 3"
          className="w-full h-64 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}