import React from "react";
import NewProductSidebar from "../components/products/NewProductSidebar";

export default function ProductsCopperCathodes() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Copper Cathodes</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <img
            src="/fargomeridian.com/assets/source-image-17.png"
            alt="Copper Cathodes"
            className="w-full max-w-2xl mx-auto rounded-lg shadow-lg mb-8 object-cover"
          />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              Copper cathodes are the purest commercially available form of copper, produced through electrorefining or electrowinning processes. Grade A copper cathodes contain a minimum of 99.99% copper and are the standard deliverable for LME-registered copper contracts.
            </p>
            <p>
              Fargo Meridian supplies copper cathodes conforming to BS EN 1978:1998 (Grade Cu-CATH-1) and ASTM B115 standards. Available in full plates (~125 kg) and custom cut sizes, shipped in bundles of approximately 2 MT. Suitable for use in wire rod, rod bar, and copper alloy production.
            </p>
            <table className="w-full border-collapse border border-gray-300 mt-4">
              <tbody>
                <tr className="border-b border-gray-300">
                  <td className="p-3 font-semibold bg-gray-50 border-r border-gray-300 w-1/3">Grade</td>
                  <td className="p-3">Grade A (Cu-CATH-1)</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="p-3 font-semibold bg-gray-50 border-r border-gray-300">Purity</td>
                  <td className="p-3">Min. 99.99% Cu</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="p-3 font-semibold bg-gray-50 border-r border-gray-300">Standard</td>
                  <td className="p-3">BS EN 1978 / ASTM B115 / LME registered</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="p-3 font-semibold bg-gray-50 border-r border-gray-300">Plate Weight</td>
                  <td className="p-3">~125 kg per plate</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold bg-gray-50 border-r border-gray-300">Bundle Weight</td>
                  <td className="p-3">~2 MT per bundle</td>
                </tr>
              </tbody>
            </table>
            <p className="italic text-gray-500">Grades & Specification can be supplied as per customer's request.</p>
          </div>
        </div>
      </div>
    </div>
  );
}