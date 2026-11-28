import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsSidePlateCuttings() {
  const specifications = {
    "Thickness:": "22 – 75mm",
    "Width:": "20 – 50mm",
    "Length:": "20Ft. Max"
  };

  return (
    <ProductTemplate
      title="Side Plate Cuttings"
      image="https://pmisg.com/wp-content/uploads/2016/09/Side-Plate-Cuttings-600x600.jpg"
      description="These Side plate cuttings are generated during Prime HR plates production."
      specifications={specifications}
    />
  );
}