import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsAluminiumAlloys() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Aluminium Alloys</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-11.png"
            alt="Aluminium Alloys"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Aluminium alloys are engineering materials produced by combining aluminium with elements such as silicon, magnesium, copper, and zinc. These alloys offer superior strength-to-weight ratios, corrosion resistance, and versatility across demanding applications.
            </p>
            <p>
              Fargo Meridian supplies a wide range of aluminium alloys suited for die casting, extrusion, rolling, and forging. Common grades include the ADC series, LM series, and A356/A380 alloys, widely used in the automotive, aerospace, and electronics sectors.
            </p>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}