import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import ProductSidebar from "../components/products/ProductSidebar";

const subcategories = [
  { name: "SS Scrap", image: "/fargomeridian.com/assets/external/asset-041.jpg", page: "ProductsSSScrap" },
];

const products = [
  { name: "Clean Aluminium Extrusion Scrap", image: "/fargomeridian.com/assets/external/asset-188.jpg", page: "ProductsCleanAluminiumExtrusion" },
  { name: "Aluminium Wheels", image: "/fargomeridian.com/assets/external/asset-048.jpg", page: "ProductsAluminiumWheels" },
  { name: "Mix SS Scrap", image: "/fargomeridian.com/assets/external/asset-180.jpg", page: "ProductsMixSSScrap" },
  { name: "Brass & Copper Mix Scrap", image: "/fargomeridian.com/assets/external/asset-182.jpg", page: "ProductsBrassCopperMix" },
  { name: "UBC Scrap", image: "/fargomeridian.com/assets/external/asset-184.jpg", page: "ProductsUBCScrap" },
  { name: "Lead Scrap", image: "/fargomeridian.com/assets/external/asset-146.jpg", page: "ProductsLeadScrap" },
  { name: "Copper Wire Scrap", image: "/fargomeridian.com/assets/external/asset-186.jpg", page: "ProductsCopperWireScrap" },
  { name: "Mix Copper Scrap", image: "/fargomeridian.com/assets/external/asset-170.jpg", page: "ProductsMixCopperScrap" },
];

export default function ProductsScrapNonFerrous() {
  return (
    <div>
      <div className="bg-[#FDF5E6] py-8 border-b border-orange-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Scrap Non-Ferrous</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <ProductSidebar />
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subcategories.map((cat) => (
              <Link
                key={cat.name}
                to={createPageUrl(cat.page)}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="aspect-square overflow-hidden flex items-center justify-center bg-gray-50">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-[#3a3a3a]">{cat.name}</h3>
                </div>
              </Link>
            ))}
            {products.map((prod) => (
              <Link
                key={prod.name}
                to={createPageUrl(prod.page)}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="aspect-square overflow-hidden flex items-center justify-center bg-gray-50">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-[#3a3a3a]">{prod.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}