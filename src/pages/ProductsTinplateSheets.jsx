import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsTinplateSheets() {
  return (
    <ProductTemplate
      title="Tinplate Sheets"
      image="/fargomeridian.com/assets/external/asset-176.jpg"
      description="We can supply Prime Overrolled/ Secondary tinplates of Plain/ Misprinted, Assorted/ Unassorted, Scroll & Blank from Australia, Malaysia and Europe. Size: Mainly in thickness of 0.15 – 0.25mm."
    >
      <div className="grid grid-cols-2 gap-4 mt-8">
        <img
          src="/fargomeridian.com/assets/external/asset-033.jpg"
          alt="Tinplate Sheets 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="/fargomeridian.com/assets/external/asset-071.jpg"
          alt="Tinplate Sheets 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}