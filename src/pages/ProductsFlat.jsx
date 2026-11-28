import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import ProductSidebar from "../components/products/ProductSidebar";

const subcategories = [
  { name: "HR", image: "https://pmisg.com/wp-content/uploads/2016/09/HR-COIL.2-300x300.jpg", page: "ProductsHR" },
  { name: "CR", image: "https://pmisg.com/wp-content/uploads/2016/09/CR-Coil.1-300x300.jpg", page: "ProductsCR" },
];

const products = [
  { name: "Electro Galvanized Coils", image: "https://pmisg.com/wp-content/uploads/2016/09/EG-coil-cover.1-1-300x300.jpg", page: "ProductsElectroGalvanizedCoils" },
  { name: "Galvanized Coils", image: "https://pmisg.com/wp-content/uploads/2016/09/1.-2-300x300.jpg", page: "ProductsGalvanizedCoils" },
  { name: "Galvalume Coils", image: "https://pmisg.com/wp-content/uploads/2016/09/1.-1-300x300.jpg", page: "ProductsGalvalumeCoils" },
  { name: "Galvanneal Coils", image: "https://pmisg.com/wp-content/uploads/2016/09/2.-3-300x300.jpg", page: "ProductsGalvannealCoils" },
  { name: "Tinplate Coils", image: "https://pmisg.com/wp-content/uploads/2016/09/1.-4-300x300.jpg", page: "ProductsTinplateCoils" },
];

export default function ProductsFlat() {
  return (
    <div>
      <div className="bg-[#FDF5E6] py-8 border-b border-orange-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Flat</h1>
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
                <div className="h-48 overflow-hidden flex items-center justify-center bg-gray-50">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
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
                <div className="h-48 overflow-hidden flex items-center justify-center bg-gray-50">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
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