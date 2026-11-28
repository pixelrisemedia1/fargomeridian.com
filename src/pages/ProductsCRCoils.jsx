import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsCRCoils() {
  const specifications = {
    "Thickness:": "0.10mm to 4.00mm",
    "Width:": "600mm to 1600mm",
    "Surface Finish:": "Super Bright, Bright, Dull & Matte",
    "Grade & Standard:": "ASTM, IS, JIS, EN, DIN, BS etc. As per customer's requirement"
  };

  return (
    <ProductTemplate
      title="CR Coils"
      image="https://pmisg.com/wp-content/uploads/2016/09/CR-Coil.1.jpg"
      description="We offer Cold Rolled Coils which are manufactured in compliance with international quality standards. These are available in various grades and sizes to fulfill the specific requirements of the clients:"
      specifications={specifications}
    />
  );
}