import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsEndPlates() {
  const specifications = {
    "Thickness:": "10mm – 75mm",
    "Width:": "75 – 310mm",
    "Length:": "5Ft. – 9Ft."
  };

  return (
    <ProductTemplate
      title="End Plates"
      image="https://pmisg.com/wp-content/uploads/2016/09/End-Plates-600x324.jpg"
      description="These End Plates are generated during Prime HR plates production."
      specifications={specifications}
    />
  );
}