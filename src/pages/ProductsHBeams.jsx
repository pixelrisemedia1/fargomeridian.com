import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsHBeams() {
  const specifications = {
    "Thickness:": "10mm and Up",
    "Length:": "Minimum 1 meter"
  };

  return (
    <ProductTemplate
      title="H Beams"
      image="/fargomeridian.com/assets/external/asset-131.jpg"
      description="We offer in thickness 10mm and Up."
      specifications={specifications}
    />
  );
}