import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsHRPO() {
  const specifications = {
    "Thickness:": "1.5mm – 4mm",
    "Width:": "3/4 Ft.",
    "Length:": "7/8 Ft."
  };

  return (
    <ProductTemplate
      title="HRPO / CR1B Sheets"
      image="/fargomeridian.com/assets/external/asset-139.jpg"
      description="HRPO/ CR1B Sheets"
      specifications={specifications}
    />
  );
}