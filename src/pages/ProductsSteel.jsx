import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import NewProductSidebar from "../components/products/NewProductSidebar";

const subSections = [
  { name: "Slabs", page: "ProductsSteelSlabs", description: "Continuous cast steel slabs for flat product rolling mills." },
  { name: "Billets", page: "ProductsSteelBillets", description: "Square and round billets for long product rolling mills." },
];

export default function ProductsSteel() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Steel</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {subSections.map((s) => (
              <Link key={s.page} to={createPageUrl(s.page)} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-100 p-5 group">
                <h3 className="font-bold text-[#3a3a3a] text-base mb-2">{s.name}</h3>
                <p className="text-gray-600 text-xs">{s.description}</p>
              </Link>
            ))}
          </div>
          <img
            src="/fargomeridian.com/assets/source-image-05.png"
            alt="Steel"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Steel remains the backbone of global infrastructure, construction, and manufacturing. Fargo Meridian supplies semi-finished steel products — slabs and billets — sourced from integrated steel mills and electric arc furnace (EAF) producers across Asia and the CIS region.
            </p>
            <p>
              Our steel products meet international quality standards and are regularly shipped to rolling mills, pipe manufacturers, and re-rollers worldwide. We offer flexible volume arrangements and competitive pricing backed by our global sourcing network.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}