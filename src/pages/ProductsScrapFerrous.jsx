import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import ProductSidebar from "../components/products/ProductSidebar";

const subcategories = [
  { name: "Rerollable Scrap", image: "/fargomeridian.com/assets/external/asset-127.jpg", page: "ProductsRerollableScrap" },
];

const products = [
  { name: "HMS", image: "/fargomeridian.com/assets/external/asset-132.jpg", page: "ProductsHMS" },
  { name: "PNS", image: "/fargomeridian.com/assets/external/asset-203.jpeg", page: "ProductsPNS" },
  { name: "Shredded Scrap/Ball Mill Scrap", image: "/fargomeridian.com/assets/external/asset-072.jpg", page: "ProductsShreddedScrap" },
  { name: "MS Turnings", image: "/fargomeridian.com/assets/external/asset-164.jpg", page: "ProductsMSTurnings" },
  { name: "Tyre Wire Bundles (Pyrolysis Processed)", image: "/fargomeridian.com/assets/external/asset-178.jpg", page: "ProductsTyreWireBundles" },
  { name: "Tinplate Bundles", image: "/fargomeridian.com/assets/external/asset-207.jpg", page: "ProductsTinplateBundles" },
];

export default function ProductsScrapFerrous() {
  return (
    <div>
      <div className="bg-[#FDF5E6] py-8 border-b border-orange-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Scrap Ferrous</h1>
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