import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsSteelBillets() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Steel Billets</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-16.png"
            alt="Steel Billets"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Steel billets are square or round section semi-finished steel products, used as feedstock for long product rolling mills that produce rebar, wire rod, sections, and other structural steel items.
            </p>
            <p>
              We supply continuously cast billets in cross sections of 100×100 mm to 180×180 mm in 6–12 meter lengths. Available in mild steel and high-tensile grades per ASTM, BS, and customer-specified chemical compositions. Origin options include Southeast Asia, India, and the CIS region.
            </p>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}