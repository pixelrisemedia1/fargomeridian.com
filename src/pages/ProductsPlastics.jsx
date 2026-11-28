import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import ProductSidebar from "../components/products/ProductSidebar";

const products = [
  { name: "Granules", image: "https://pmisg.com/wp-content/uploads/2016/09/collage-94-300x300.jpg", page: "ProductsGranules" },
  { name: "HDPE", image: "https://pmisg.com/wp-content/uploads/2016/09/DSC01584-300x300.jpg", page: "ProductsHDPE" },
  { name: "LDPE", image: "https://pmisg.com/wp-content/uploads/2016/09/1-5-300x300.jpg", page: "ProductsLDPE" },
  { name: "PP", image: "https://pmisg.com/wp-content/uploads/2016/09/DSC01576-300x300.jpg", page: "ProductsPP" },
];

export default function ProductsPlastics() {
  return (
    <div>
      <div className="bg-[#FDF5E6] py-8 border-b border-orange-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Plastics</h1>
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