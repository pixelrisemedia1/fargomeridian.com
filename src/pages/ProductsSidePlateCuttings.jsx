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
      image="/fargomeridian.com/assets/external/asset-161.jpg"
      description="These Side plate cuttings are generated during Prime HR plates production."
      specifications={specifications}
    />
  );
}