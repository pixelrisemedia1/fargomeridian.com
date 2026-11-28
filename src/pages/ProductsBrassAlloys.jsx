import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsBrassAlloys() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Brass Alloys</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-14.png"
            alt="Brass Alloys"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Brass alloys are engineered compositions of copper and zinc, often with additions of lead, tin, aluminium, or nickel to achieve specific mechanical and chemical properties. Different alloy families serve distinct industrial functions — from high-conductivity electrical applications to high-strength structural uses.
            </p>
            <p>
              Fargo Meridian supplies a range of brass alloy grades including free-cutting brass, naval brass, cartridge brass, and admiralty brass. Our alloys comply with ASTM, BS, and JIS standards, and are available in cast ingot, rod, or billet form depending on customer requirements.
            </p>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}