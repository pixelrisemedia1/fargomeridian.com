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
      image="https://pmisg.com/wp-content/uploads/2016/09/HRPO-600x547.jpg"
      description="HRPO/ CR1B Sheets"
      specifications={specifications}
    />
  );
}