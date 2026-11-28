import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsCopper() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Copper</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <div className="mb-10">
            <Link to={createPageUrl("ProductsCopperCathodes")} className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-100 p-5 max-w-xs">
              <h3 className="font-bold text-[#3a3a3a] text-base mb-2">Cathodes</h3>
              <p className="text-gray-600 text-xs">Grade A copper cathodes meeting LME standards (99.99% Cu).</p>
            </Link>
          </div>
          <img
            src="/fargomeridian.com/assets/source-image-06.png"
            alt="Copper"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Copper is one of the world's most essential industrial metals, prized for its exceptional electrical and thermal conductivity, corrosion resistance, and ductility. It is a critical input for the electrical, electronics, construction, and renewable energy sectors.
            </p>
            <p>
              Fargo Meridian supplies Grade A copper cathodes meeting LME standards, sourced from certified primary copper producers. Our copper supply chain supports wire rod mills, cable manufacturers, brass producers, and other downstream processors across Asia and the Middle East.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}