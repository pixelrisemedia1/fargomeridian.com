import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import NewProductSidebar from "../components/products/NewProductSidebar";

const subSections = [
  {
    name: "Alloys",
    page: "ProductsAluminiumAlloys",
    image: "/fargomeridian.com/assets/source-image-11.png",
    description: "High-performance aluminium alloys for die casting, extrusion, and forging.",
  },
  {
    name: "Ingots",
    page: "ProductsAluminiumIngots",
    image: "/fargomeridian.com/assets/source-image-12.png",
    description: "Primary and secondary aluminium ingots meeting LME standards.",
  },
  {
    name: "Wire Rod",
    page: "ProductsAluminiumWireRod",
    image: "/fargomeridian.com/assets/source-image-02.png",
    description: "EC-grade aluminium wire rod for electrical and cable manufacturing.",
  },
];

export default function ProductsAluminium() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Aluminium</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          {/* Sub-section cards at the top */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
            {subSections.map((s) => (
              <Link
                key={s.page}
                to={createPageUrl(s.page)}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group border border-gray-100"
              >
                <div className="h-44 overflow-hidden bg-gray-100">
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[#3a3a3a] text-base mb-1">{s.name}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{s.description}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Main image and info below */}
          <img
            src="/fargomeridian.com/assets/source-image-03.png"
            alt="Aluminium"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Fargo Meridian is a trusted supplier of high-quality aluminium products, serving clients across manufacturing, construction, automotive, and packaging industries. Our aluminium portfolio covers alloys, ingots, and wire rod — all sourced from reputable smelters and mills to ensure consistent quality and reliable supply.
            </p>
            <p>
              We supply to customers across Asia, the Middle East, and Europe, offering competitive pricing, flexible quantities, and prompt logistics. Grades and specifications can be supplied as per customer's requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}