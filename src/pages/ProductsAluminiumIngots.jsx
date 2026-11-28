import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsAluminiumIngots() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Aluminium Ingots</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-12.png"
            alt="Aluminium Ingots"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Aluminium ingots are the primary form in which aluminium is traded internationally. Cast from refined aluminium, these ingots serve as the raw material input for smelters, foundries, and rolling mills worldwide.
            </p>
            <p>
              We supply standard T-bar and sow ingots with aluminium purity ranging from 99.5% to 99.9% (P0202 to P1020A grade), meeting LME standards. Our ingots are sourced from certified primary smelters and are available in both bulk and container shipments.
            </p>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}