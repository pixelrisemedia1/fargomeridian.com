import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { ChevronDown, ChevronRight } from "lucide-react";

const sidebarCategories = [
  {
    name: "Aluminium",
    page: "ProductsAluminium",
    children: [
      { name: "Alloys", page: "ProductsAluminiumAlloys" },
      { name: "Ingots", page: "ProductsAluminiumIngots" },
      { name: "Wire Rod", page: "ProductsAluminiumWireRod" },
    ],
  },
  {
    name: "Brass",
    page: "ProductsBrass",
    children: [
      { name: "Ingots", page: "ProductsBrassIngots" },
      { name: "Alloys", page: "ProductsBrassAlloys" },
    ],
  },
  {
    name: "Steel",
    page: "ProductsSteel",
    children: [
      { name: "Slabs", page: "ProductsSteelSlabs" },
      { name: "Billets", page: "ProductsSteelBillets" },
    ],
  },
  {
    name: "Copper",
    page: "ProductsCopper",
    children: [
      { name: "Cathodes", page: "ProductsCopperCathodes" },
    ],
  },
];

function SidebarItem({ item, level = 0 }) {
  const location = useLocation();
  const currentPage = location.pathname.split("/").pop();
  const isActive = currentPage === item.page;

  const isParentOfActive = item.children?.some(
    (child) => child.page === currentPage || child.children?.some((c) => c.page === currentPage)
  );

  const [open, setOpen] = useState(isParentOfActive || isActive);

  useEffect(() => {
    if (isParentOfActive || isActive) setOpen(true);
  }, [location.pathname]);

  const hasChildren = item.children && item.children.length > 0;
  const paddingLeft = level * 14;

  return (
    <div>
      <div
        className={`flex items-center gap-1 py-1.5 cursor-pointer rounded transition-colors ${
          isActive ? "text-[#E8712B] font-bold" : "text-[#E8712B] hover:text-[#d66325]"
        }`}
        style={{ paddingLeft: `${paddingLeft}px` }}
      >
        {hasChildren ? (
          <button
            onClick={() => setOpen(!open)}
            className="focus:outline-none shrink-0"
          >
            {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        ) : (
          <span className="w-4 text-sm shrink-0">►</span>
        )}
        <Link
          to={createPageUrl(item.page)}
          className={`text-sm font-medium flex-1 hover:underline ${isActive ? "underline" : ""}`}
        >
          {item.name}
        </Link>
      </div>
      {open && hasChildren && (
        <div>
          {item.children.map((child) => (
            <SidebarItem key={child.page} item={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function NewProductSidebar() {
  return (
    <div className="w-full md:w-56 shrink-0">
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
        <h3 className="font-bold text-[#3a3a3a] mb-4 text-sm uppercase tracking-wide">Product Categories</h3>
        <div className="space-y-0.5">
          {sidebarCategories.map((cat) => (
            <SidebarItem key={cat.page} item={cat} level={0} />
          ))}
        </div>
      </div>
    </div>
  );
}