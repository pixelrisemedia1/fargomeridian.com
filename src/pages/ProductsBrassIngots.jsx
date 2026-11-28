import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsBrassIngots() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Brass Ingots</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-13.png"
            alt="Brass Ingots"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Brass ingots are produced by melting and casting brass alloys into standard ingot shapes for easy handling, transport, and remelting. They are the primary feedstock for foundries producing brass components such as valves, fittings, fasteners, and decorative parts.
            </p>
            <p>
              We supply brass ingots in standard yellow brass compositions (Cu 60–63%, Zn 37–40%) as well as special grade high-tensile and leaded brass ingots. Available in standard ingot weights of 5–25 kg with consistent chemical analysis per heat.
            </p>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}