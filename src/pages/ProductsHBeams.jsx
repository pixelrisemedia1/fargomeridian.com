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
      image="https://pmisg.com/wp-content/uploads/2016/09/H-Beams-600x600.jpg"
      description="We offer in thickness 10mm and Up."
      specifications={specifications}
    />
  );
}