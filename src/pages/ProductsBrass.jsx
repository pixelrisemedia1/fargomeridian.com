import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import NewProductSidebar from "../components/products/NewProductSidebar";

const subSections = [
  {
    name: "Ingots",
    page: "ProductsBrassIngots",
    description: "Standard yellow brass ingots for foundries and die-casters.",
  },
  {
    name: "Alloys",
    page: "ProductsBrassAlloys",
    description: "Engineered brass alloy grades including free-cutting, naval, and cartridge brass.",
  },
];

export default function ProductsBrass() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Brass</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          {/* Sub-section cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {subSections.map((s) => (
              <Link
                key={s.page}
                to={createPageUrl(s.page)}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group border border-gray-100 p-5"
              >
                <h3 className="font-bold text-[#3a3a3a] text-base mb-2">{s.name}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{s.description}</p>
              </Link>
            ))}
          </div>

          <img
            src="/fargomeridian.com/assets/source-image-04.png"
            alt="Brass"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Brass — an alloy of copper and zinc — is one of the most widely used non-ferrous metals in global trade. Valued for its machinability, corrosion resistance, aesthetic appearance, and acoustic properties, brass finds application in plumbing, electrical, decorative, and industrial manufacturing.
            </p>
            <p>
              Fargo Meridian sources and supplies brass ingots and alloys from certified producers, ensuring consistent composition and metallurgical quality. We serve foundries, die-casters, and component manufacturers across Asia and beyond.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}