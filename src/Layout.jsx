import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "./utils";
import { Menu, X, ChevronDown } from "lucide-react";

const COMPANY = "Fargo Meridian Pte. Ltd.";
const ADDRESS_LINE1 = "463 Crawford Lane";
const ADDRESS_LINE2 = "#02-11, Singapore 190463";

const navItems = [
  { label: "Home", page: "Home" },
  {
    label: "About Us",
    page: "About",
    children: [
      { label: "Corporate Profile", page: "About" },
      { label: "Vision / Mission / Core Values", page: "VisionMission" },
      { label: "Executive Director's Message", page: "ExecutiveDirectorMessage" },
      { label: "Global Networks", page: "GlobalNetworks" },
    ],
  },
  { 
    label: "Products", 
    page: "Products",
    children: [
      { label: "Aluminium", page: "ProductsAluminium" },
      { label: "Brass", page: "ProductsBrass" },
      { label: "Steel", page: "ProductsSteel" },
      { label: "Copper", page: "ProductsCopper" },
      { label: "Image Gallery", page: "ImageGalleryPage" },
    ],
  },

  { label: "Contact Us", page: "Contact" },
];

const productLinks = ["Aluminium", "Brass", "Steel", "Copper"];

function NavDropdown({ item, mobile, onClose }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <Link
        to={createPageUrl(item.page)}
        className={`${mobile ? "block px-4 py-2 text-gray-700 hover:bg-orange-50" : "px-6 py-3 text-[#3a3a3a] hover:text-[#E8712B] transition-colors text-base font-medium whitespace-nowrap"}`}
        onClick={onClose}
      >
        {item.label}
      </Link>
    );
  }

  const handleClick = (e) => {
    if (mobile) {
      setOpen(!open);
    } else {
      setOpen(!open);
    }
  };

  return (
    <div className={mobile ? "" : "relative"}>
      <button
        onClick={handleClick}
        className={`${mobile ? "flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:bg-orange-50" : "flex items-center gap-1 px-6 py-3 text-[#3a3a3a] hover:text-[#E8712B] transition-colors text-base font-medium whitespace-nowrap"}`}
      >
        {item.label}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className={mobile ? "pl-4 bg-gray-50" : "absolute top-full left-0 bg-white shadow-lg rounded-b-lg border border-gray-100 min-w-[240px] z-50"}>
          <Link
            to={createPageUrl(item.page)}
            className="block px-4 py-2.5 text-sm font-medium text-[#3a3a3a] hover:bg-orange-50 hover:text-[#E8712B] transition-colors border-b border-gray-100"
            onClick={() => { setOpen(false); onClose?.(); }}
          >
            {item.label}
          </Link>
          {item.children.map((child) => (
            <Link
              key={child.page}
              to={createPageUrl(child.page)}
              className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#E8712B] transition-colors"
              onClick={() => { setOpen(false); onClose?.(); }}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        :root {
          --cream: #ffffff;
          --orange: #E8712B;
          --charcoal: #3A3A3A;
        }
        body { background-color: #ffffff; }
      `}</style>

      {/* Header */}
      <header className="bg-[#F2F2F2] border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center shrink-0">
              <img 
                src="/fargomeridian.com/assets/source-image-01.png" 
                alt="Fargo Meridian" 
                className="h-12 md:h-14 w-auto"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center">
              {navItems.map((item) => (
                <NavDropdown key={item.label} item={item} />
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-gray-700"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="lg:hidden bg-white border-t shadow-lg">
            {navItems.map((item) => (
              <NavDropdown key={item.label} item={item} mobile onClose={() => setMobileOpen(false)} />
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-white">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#F2F2F2] border-t border-gray-200 text-gray-600">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex flex-wrap justify-center gap-4 text-sm mb-6">
            <Link to={createPageUrl("Home")} className="hover:text-[#E8712B] transition-colors">Home</Link>
            <Link to={createPageUrl("About")} className="hover:text-[#E8712B] transition-colors">About Us</Link>
            <Link to={createPageUrl("GlobalNetworks")} className="hover:text-[#E8712B] transition-colors">Global Networks</Link>
            <Link to={createPageUrl("Contact")} className="hover:text-[#E8712B] transition-colors">Contact Us</Link>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-sm mb-8">
            <span className="text-gray-400">Our Products –</span>
            {productLinks.map((p) => (
              <Link
                key={p}
                to={createPageUrl("Products")}
                className="hover:text-[#E8712B] transition-colors"
              >
                {p}
              </Link>
            ))}
          </div>
          <div className="text-center text-sm text-gray-400">
            © Copyright {new Date().getFullYear()} {COMPANY}. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}