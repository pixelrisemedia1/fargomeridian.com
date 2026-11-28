import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { ChevronDown, ChevronRight } from "lucide-react";

const sidebarCategories = [
  {
    name: "Metals",
    page: "ProductsMetals",
    children: [
      {
        name: "Prime",
        page: "ProductsPrime",
        children: [
          {
            name: "Ferrous",
            page: "ProductsFerrous",
            children: [
              {
                name: "Flat",
                page: "ProductsFlat",
                children: [
                  {
                    name: "HR",
                    page: "ProductsHR",
                    children: [
                      { name: "HR Coils", page: "ProductsHRCoils" },
                      { name: "HR Sheets", page: "ProductsHRSheets" },
                    ],
                  },
                  {
                    name: "CR",
                    page: "ProductsCR",
                    children: [
                      { name: "CR Coils", page: "ProductsCRCoils" },
                      { name: "CR Sheets", page: "ProductsCRSheets" },
                    ],
                  },
                  { name: "Electro Galvanized Coils", page: "ProductsElectroGalvanizedCoils" },
                  { name: "Galvanized Coils", page: "ProductsGalvanizedCoils" },
                  { name: "Galvalume Coils", page: "ProductsGalvalumeCoils" },
                  { name: "Galvanneal Coils", page: "ProductsGalvannealCoils" },
                  { name: "Tinplate Coils", page: "ProductsTinplateCoils" },
                ],
              },
              {
                name: "Long",
                page: "ProductsLong",
                children: [
                  { name: "Deformed Bars", page: "ProductsDeformedBars" },
                  { name: "MS Billets", page: "ProductsMSBillets" },
                  { name: "Wire Rods", page: "ProductsWireRods" },
                ],
              },
              {
                name: "Pipes",
                page: "ProductsPipes",
                children: [
                  { name: "MS Pipes", page: "ProductsMSPipes" },
                  { name: "MS Galvanized Pipes", page: "ProductsMSGalvanizedPipes" },
                  { name: "Seamless Pipes", page: "ProductsSeamlessPipes" },
                ],
              },
            ],
          },
          {
            name: "Non Ferrous",
            page: "ProductsNonFerrous",
            children: [
              { name: "Aluminium Ingots", page: "ProductsAluminiumIngots" },
              { name: "Copper Cathodes", page: "ProductsCopperCathodes" },
              { name: "Lead Ingots", page: "ProductsLeadIngots" },
              { name: "Nickel Cathodes", page: "ProductsNickelCathodes" },
              { name: "SS Coils", page: "ProductsSSCoils" },
              { name: "SS Sheets", page: "ProductsSSSheets" },
              { name: "SS Pipes", page: "ProductsSSPipes" },
            ],
          },
        ],
      },
      {
        name: "Secondary",
        page: "ProductsSecondary",
        children: [
          {
            name: "Ferrous",
            page: "ProductsSecondaryFerrous",
            children: [
              { name: "HRPO / CR1B Sheets", page: "ProductsHRPO" },
              { name: "GI Coils", page: "ProductsGICoils" },
              { name: "Cover Sheets", page: "ProductsCoverSheets" },
              { name: "EG Cut Sheets", page: "ProductsEGCutSheets" },
              { name: "Silicon Coils", page: "ProductsSiliconCoils" },
              { name: "Tinplate Sheets", page: "ProductsTinplateSheets" },
              { name: "EG Sheets", page: "ProductsEGSheets" },
            ],
          },
          {
            name: "Non-Ferrous",
            page: "ProductsSecondaryNonFerrous",
            children: [
              { name: "Secondary Aluminium Ingots", page: "ProductsSecondaryAluminiumIngots" },
              { name: "Secondary Lead Ingots", page: "ProductsSecondaryLeadIngots" },
              { name: "SS Coils", page: "ProductsSecondarySSCoils" },
            ],
          },
        ],
      },
      {
        name: "Scrap",
        page: "ProductsScrap",
        children: [
          {
            name: "Ferrous",
            page: "ProductsScrapFerrous",
            children: [
              {
                name: "Rerollable Scrap",
                page: "ProductsRerollableScrap",
                children: [
                  { name: "End Plates", page: "ProductsEndPlates" },
                  { name: "Half Moon Pipes", page: "ProductsHalfMoonPipes" },
                  { name: "H Beams", page: "ProductsHBeams" },
                  { name: "Side Plate Cuttings", page: "ProductsSidePlateCuttings" },
                ],
              },
              { name: "HMS", page: "ProductsHMS" },
              { name: "PNS", page: "ProductsPNS" },
              { name: "Shredded Scrap", page: "ProductsShreddedScrap" },
              { name: "MS Turnings", page: "ProductsMSTurnings" },
              { name: "Tyre Wire Bundles", page: "ProductsTyreWireBundles" },
              { name: "Tinplate Bundles", page: "ProductsTinplateBundles" },
            ],
          },
          {
            name: "Non-Ferrous",
            page: "ProductsScrapNonFerrous",
            children: [
              {
                name: "SS Scrap",
                page: "ProductsSSScrap",
                children: [
                  {
                    name: "Solid",
                    page: "ProductsSSSolid",
                    children: [
                      { name: "SS 430 and SS 410", page: "ProductsSS430410" },
                      { name: "SS 201", page: "ProductsSS201" },
                      { name: "SS 304 and SS 316", page: "ProductsSS304316" },
                    ],
                  },
                  { name: "Turnings", page: "ProductsSSTurnings" },
                ],
              },
              { name: "Clean Aluminium Extrusion", page: "ProductsCleanAluminiumExtrusion" },
              { name: "Aluminium Wheels", page: "ProductsAluminiumWheels" },
              { name: "Mix SS Scrap", page: "ProductsMixSSScrap" },
              { name: "Brass & Copper Mix", page: "ProductsBrassCopperMix" },
              { name: "UBC Scrap", page: "ProductsUBCScrap" },
              { name: "Lead Scrap", page: "ProductsLeadScrap" },
              { name: "Copper Wire Scrap", page: "ProductsCopperWireScrap" },
              { name: "Mix Copper Scrap", page: "ProductsMixCopperScrap" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Foundry Raw Material",
    page: "ProductsFoundry",
    children: [
      { name: "CR Corner Cutting Scrap", page: "ProductsCRCornerCutting" },
      { name: "CR Bundle Scrap", page: "ProductsCRBundle" },
      { name: "CR Punching Scrap", page: "ProductsCRPunching" },
      { name: "Cast Iron Borings", page: "ProductsCastIronBorings" },
      { name: "Foundry Pig Iron", page: "ProductsFoundryPigIron" },
    ],
  },
  {
    name: "Processed Skull",
    page: "ProductsSkull",
    children: [
      { name: "Processed Skull", page: "ProductsProcessedSkull" },
    ],
  },
  {
    name: "Secondary Pig Iron",
    page: "ProductsPigIron",
    children: [
      { name: "Secondary Pig Iron", page: "ProductsSecondaryPigIron" },
    ],
  },
  {
    name: "Plastics",
    page: "ProductsPlastics",
    children: [
      { name: "Granules", page: "ProductsGranules" },
      { name: "HDPE", page: "ProductsHDPE" },
      { name: "LDPE", page: "ProductsLDPE" },
      { name: "PP", page: "ProductsPP" },
    ],
  },
  {
    name: "Minerals",
    page: "ProductsMinerals",
    children: [
      {
        name: "Iron Ore",
        page: "ProductsIronOre",
        children: [
          { name: "Iron Ore Lumps", page: "ProductsIronOreLumps" },
          { name: "Iron Ore Fines", page: "ProductsIronOreFines" },
        ],
      },
      {
        name: "Mill Scale",
        page: "ProductsMillScale",
        children: [
          { name: "Mill Scale", page: "ProductsMillScaleProduct" },
        ],
      },
    ],
  },
  {
    name: "Others",
    page: "ProductsOthers",
    children: [
      { name: "Coal", page: "ProductsCoal" },
      { name: "Rice", page: "ProductsRice" },
      { name: "Soft Commodities", page: "ProductsSoftCommodities" },
      { name: "Used Tyres", page: "ProductsUsedTyres" },
    ],
  },
];

function findPathToPage(categories, targetPage, currentPath = []) {
  for (const cat of categories) {
    const newPath = [...currentPath, cat.page];
    if (cat.page === targetPage) {
      return newPath;
    }
    if (cat.children) {
      const found = findPathToPage(cat.children, targetPage, newPath);
      if (found) return found;
    }
  }
  return null;
}

function SidebarCategory({ category, level = 0, expandedPages }) {
  const navigate = useNavigate();
  const isExpanded = expandedPages.has(category.page);
  const hasChildren = category.children && category.children.length > 0;

  const paddingClass = `pl-${level * 4}`;
  const paddingStyle = { paddingLeft: `${level * 16}px` };

  const handleArrowClick = (e) => {
    e.stopPropagation();
    if (category.page) {
      navigate(createPageUrl(category.page));
    }
  };

  const handleTextClick = () => {
    if (category.page) {
      navigate(createPageUrl(category.page));
    }
  };

  return (
    <div>
      <div className="flex items-center gap-1 py-1" style={paddingStyle}>
        {hasChildren ? (
          <button onClick={handleArrowClick} className="text-[#E8712B] hover:text-[#d66325] focus:outline-none">
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        ) : (
          <span className="w-4 text-[#E8712B] text-sm">►</span>
        )}
        <span
          onClick={handleTextClick}
          className="text-sm text-[#E8712B] font-medium cursor-pointer hover:underline flex-1"
        >
          {category.name}
        </span>
      </div>
      {isExpanded && hasChildren && (
        <div>
          {category.children.map((child) => (
            <SidebarCategory key={child.name} category={child} level={level + 1} expandedPages={expandedPages} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductSidebar() {
  const location = useLocation();
  const [expandedPages, setExpandedPages] = useState(new Set());

  useEffect(() => {
    // Extract current page from URL
    const pathParts = location.pathname.split('/');
    const currentPage = pathParts[pathParts.length - 1] || 'Home';
    
    // Find path to current page
    const path = findPathToPage(sidebarCategories, currentPage);
    if (path) {
      setExpandedPages(new Set(path));
    }
  }, [location.pathname]);

  return (
    <div className="w-full md:w-64 shrink-0 bg-white rounded-lg p-4 shadow-sm">
      <h3 className="font-bold text-[#3a3a3a] mb-4">Product Categories</h3>
      <div className="space-y-1">
        {sidebarCategories.map((cat) => (
          <SidebarCategory key={cat.name} category={cat} expandedPages={expandedPages} />
        ))}
      </div>
    </div>
  );
}