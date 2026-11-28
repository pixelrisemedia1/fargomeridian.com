import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";

const items = [
  { label: "Corporate Profile", page: "About", id: "profile" },
  { label: "Vision / Mission / Core Values & Corporate Culture", page: "VisionMission", id: "vision" },
  { label: "Executive Director's Message", page: "ExecutiveDirectorMessage", id: "director" },
  { label: "Global Networks", page: "GlobalNetworks", id: "networks" },
];

export default function AboutSidebar({ active }) {
  return (
    <div className="w-full md:w-64 shrink-0">
      <div className="bg-[#E8712B] rounded-lg overflow-hidden">
        {items.map((item) => (
          <Link
            key={item.id}
            to={createPageUrl(item.page)}
            className={`block px-5 py-3 text-sm transition-colors border-b border-orange-400/30 last:border-b-0 ${
              active === item.id
                ? "bg-orange-700 text-white font-medium"
                : "text-orange-100 hover:bg-orange-600 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}