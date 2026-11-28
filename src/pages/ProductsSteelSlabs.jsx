import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsSteelSlabs() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Steel Slabs</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-15.png"
            alt="Steel Slabs"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Steel slabs are flat, rectangular semi-finished products produced by continuous casting of molten steel. They serve as the primary feedstock for hot rolling mills producing flat-rolled products such as hot-rolled coils, plates, and sheets.
            </p>
            <p>
              Fargo Meridian supplies continuous cast slabs in standard widths of 900–2100 mm and thicknesses of 150–250 mm in various carbon and low-alloy steel grades including SAE 1006, 1008, 1010, and higher carbon grades. Mill test certificates are provided with each shipment.
            </p>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}