import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import ProductSidebar from "../components/products/ProductSidebar";

const products = [
  { name: "CR Corner Cutting Scrap", image: "/fargomeridian.com/assets/external/asset-031.jpg", page: "ProductsCRCornerCutting" },
  { name: "CR Bundle Scrap", image: "/fargomeridian.com/assets/external/asset-029.jpg", page: "ProductsCRBundle" },
  { name: "CR Punching Scrap", image: "/fargomeridian.com/assets/external/asset-055.jpg", page: "ProductsCRPunching" },
  { name: "Cast Iron Borings", image: "/fargomeridian.com/assets/external/asset-030.jpg", page: "ProductsCastIronBorings" },
  { name: "Foundry Pig Iron", image: "/fargomeridian.com/assets/external/asset-202.jpg", page: "ProductsFoundryPigIron" },
];

export default function ProductsFoundry() {
  return (
    <div>
      <div className="bg-[#FDF5E6] py-8 border-b border-orange-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Foundry Raw Material</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <ProductSidebar />
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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