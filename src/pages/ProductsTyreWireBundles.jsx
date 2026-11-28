import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsTyreWireBundles() {
  return (
    <ProductTemplate
      title="Tyre Wire Bundles (Pyrolysis Processed)"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-84.jpg"
      description="Clean Tyre Wire Scrap in smaller bundles with very good & compact packing. It goes through further process to eliminate excessive carbon black. The bundle size: 850x950x550mm (approx). This Scrap is also available in different types & Bundles size."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/Tyre-Wire-Bundle-2.jpg"
          alt="Tyre Wire Bundle 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/Tyre-Wire-Bundle-1.jpg"
          alt="Tyre Wire Bundle 1"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}