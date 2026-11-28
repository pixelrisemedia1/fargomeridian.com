import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsAluminiumWireRod() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Aluminium Wire Rod</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-02.png"
            alt="Aluminium Wire Rod"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Aluminium wire rod is a continuous cast product used extensively in the electrical and cable manufacturing industry. Its excellent electrical conductivity, light weight, and corrosion resistance make it a preferred choice over copper in many overhead power transmission applications.
            </p>
            <p>
              Fargo Meridian supplies aluminium wire rod in 9.5mm and 12mm diameters, in EC-grade (electrical conductor grade) with minimum 99.7% purity, in coil weights of approximately 2MT. Alloy wire rod in the 1xxx, 6xxx, and 8xxx series is also available for specialty applications.
            </p>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}