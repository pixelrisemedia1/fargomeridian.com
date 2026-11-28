import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsMillScaleProduct() {
  return (
    <ProductTemplate
      title="Mill Scale"
      image="https://pmisg.com/wp-content/uploads/2016/09/2016-06-29-PHOTO-00000109-600x600.jpg"
    >
      <div className="mb-8">
        <h3 className="text-xl font-bold text-[#3a3a3a] mb-4">Specification:</h3>
        <table className="w-full border-collapse border border-gray-300 mb-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border border-gray-300 text-left">Chemical Composition (on dry basis)</th>
              <th className="p-3 border border-gray-300 text-left">Results</th>
              <th className="p-3 border border-gray-300 text-left">Method</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border border-gray-300">Fe</td>
              <td className="p-3 border border-gray-300">72.56 %</td>
              <td className="p-3 border border-gray-300">GB/T 6730.5.2007</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300">SiO₂+ CaO</td>
              <td className="p-3 border border-gray-300">0.75%</td>
              <td className="p-3 border border-gray-300">ISO 1153-2010</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300">Al₂O₃</td>
              <td className="p-3 border border-gray-300">0.085 %</td>
              <td className="p-3 border border-gray-300">ISO 1153-2010</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300">P</td>
              <td className="p-3 border border-gray-300">0.021 %</td>
              <td className="p-3 border border-gray-300">ISO 1153-2010</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300">S</td>
              <td className="p-3 border border-gray-300">0.060 %</td>
              <td className="p-3 border border-gray-300">GB/T 6730.61-2005</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300">Moisture</td>
              <td className="p-3 border border-gray-300">6.86 %</td>
              <td className="p-3 border border-gray-300">Free At 105⁰ C</td>
            </tr>
          </tbody>
        </table>
        <h3 className="text-xl font-bold text-[#3a3a3a] mb-4">Physical Composition:</h3>
        <table className="w-full border-collapse border border-gray-300">
          <tbody>
            <tr>
              <td className="p-3 border border-gray-300 font-semibold">Size Below 10mm</td>
              <td className="p-3 border border-gray-300">99.04 %</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300 font-semibold">Size Above 10mm</td>
              <td className="p-3 border border-gray-300">0.96 %</td>
            </tr>
          </tbody>
        </table>
      </div>
    </ProductTemplate>
  );
}