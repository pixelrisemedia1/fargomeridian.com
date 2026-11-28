import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import NewProductSidebar from "../components/products/NewProductSidebar";

const categories = [
  {
    name: "Aluminium",
    page: "ProductsAluminium",
    image: "/fargomeridian.com/assets/source-image-03.png",
    description: "Aluminium alloys, ingots, and wire rod for industrial applications worldwide.",
  },
  {
    name: "Brass",
    page: "ProductsBrass",
    image: "/fargomeridian.com/assets/source-image-04.png",
    description: "High-quality brass ingots and alloys for manufacturing and engineering.",
  },
  {
    name: "Steel",
    page: "ProductsSteel",
    image: "/fargomeridian.com/assets/source-image-05.png",
    description: "Steel slabs and billets sourced from trusted mills across the globe.",
  },
  {
    name: "Copper",
    page: "ProductsCopper",
    image: "/fargomeridian.com/assets/source-image-06.png",
    description: "Premium copper cathodes meeting international quality standards.",
  },
];

export default function Products() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Products</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <NewProductSidebar />
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={createPageUrl(cat.page)}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="h-52 overflow-hidden bg-gray-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#3a3a3a] text-lg mb-1">{cat.name}</h3>
                  <p className="text-gray-600 text-sm">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}