import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsSecondaryAluminiumIngots() {
  const specifications = {
    "Standard Ingot Size:": "600mm X 120mm X 100mm",
    "Standard Ingot Weight:": "10 kg"
  };

  return (
    <ProductTemplate
      title="Secondary Aluminium Ingots"
      image="https://pmisg.com/wp-content/uploads/2016/11/20160801_170100-600x600.jpg"
      description="We can supply secondary Aluminium Ingots (with Al 96%+) on regular basis in container loads. It can be also supplied in other sizes & weight."
      specifications={specifications}
    />
  );
}