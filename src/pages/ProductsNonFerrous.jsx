import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import ProductSidebar from "../components/products/ProductSidebar";

const products = [
  { name: "Aluminium Ingots", image: "/fargomeridian.com/assets/external/asset-106.jpg", page: "ProductsAluminiumIngots" },
  { name: "Copper Cathodes", image: "/fargomeridian.com/assets/external/asset-028.jpg", page: "ProductsCopperCathodes" },
  { name: "Lead Ingots", image: "/fargomeridian.com/assets/external/asset-036.jpg", page: "ProductsLeadIngots" },
  { name: "Nickel Cathodes", image: "/fargomeridian.com/assets/external/asset-152.jpg", page: "ProductsNickelCathodes" },
  { name: "SS Coils", image: "/fargomeridian.com/assets/external/asset-162.jpg", page: "ProductsSSCoils" },
  { name: "SS Sheets", image: "/fargomeridian.com/assets/external/asset-213.jpg", page: "ProductsSSSheets" },
  { name: "SS Pipes", image: "/fargomeridian.com/assets/external/asset-211.jpg", page: "ProductsSSPipes" },
];

export default function ProductsNonFerrous() {
  return (
    <div>
      <div className="bg-[#FDF5E6] py-8 border-b border-orange-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Non Ferrous</h1>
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