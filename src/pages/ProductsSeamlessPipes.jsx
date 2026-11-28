import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsSeamlessPipes() {
  return (
    <ProductTemplate
      title="Seamless Pipes"
      image="https://pmisg.com/wp-content/uploads/2016/09/Seamless-Pipe-600x600.jpg"
      description="Premium quality Mild Steel Seamless Pipes. Available in various specifications, these products are fabricated utilizing quality-approved raw material and other basic components at manufacturer's end. Grade & Size: As per clients' specifications and requirement."
    >
      <div className="mt-8">
        <h3 className="text-xl font-bold text-[#3a3a3a] mb-4">Features:</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Ability to withstand in severe temperature</li>
          <li>Robust product</li>
          <li>Optimum performance</li>
          <li>Highly durable</li>
          <li>Accurate dimension</li>
        </ul>
      </div>
    </ProductTemplate>
  );
}