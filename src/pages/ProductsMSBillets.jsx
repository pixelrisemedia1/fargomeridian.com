import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsMSBillets() {
  return (
    <ProductTemplate
      title="MS Billets"
      image="https://pmisg.com/wp-content/uploads/2016/09/MS-Billets-600x433.jpg"
      description="Mild Steel Billets which are also called Non-Alloy Steel Billets. They are useful for making construction bars and other structural steel."
    >
      <div className="mb-8">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 border border-gray-300 text-left">GRADE</th>
              <th className="p-3 border border-gray-300 text-left">Manganese (Mn%)</th>
              <th className="p-3 border border-gray-300 text-left">Silicon (Si%)</th>
              <th className="p-3 border border-gray-300 text-left">Carbon (C%)</th>
              <th className="p-3 border border-gray-300 text-left">Phosphorous (P%)</th>
              <th className="p-3 border border-gray-300 text-left">Sulphur (S%)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border border-gray-300 font-semibold">Commercial</td>
              <td className="p-3 border border-gray-300">0.60 min</td>
              <td className="p-3 border border-gray-300">0.15 min</td>
              <td className="p-3 border border-gray-300">0.15 min</td>
              <td className="p-3 border border-gray-300">0.07 max</td>
              <td className="p-3 border border-gray-300">0.06 max</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300 font-semibold">Grade 40</td>
              <td className="p-3 border border-gray-300">0.70 – 0.90</td>
              <td className="p-3 border border-gray-300">0.23 – 0.27</td>
              <td className="p-3 border border-gray-300">0.20 – 0.35</td>
              <td className="p-3 border border-gray-300">0.05 max</td>
              <td className="p-3 border border-gray-300">0.05 max</td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-300 font-semibold">Grade 60</td>
              <td className="p-3 border border-gray-300">1.20 – 1.40</td>
              <td className="p-3 border border-gray-300">0.25 – 0.35</td>
              <td className="p-3 border border-gray-300">0.30 – 0.36</td>
              <td className="p-3 border border-gray-300">0.05 max</td>
              <td className="p-3 border border-gray-300">0.05 max</td>
            </tr>
            <tr>
              <td colSpan={6} className="p-3 border border-gray-300"><strong>Sizes (mm):</strong> 100×100, 120×120, 125×125, 130×130, 150×150.</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-600 mt-4 italic">Other Grades & Specification can be supplied as per customer's request.</p>
      </div>
    </ProductTemplate>
  );
}