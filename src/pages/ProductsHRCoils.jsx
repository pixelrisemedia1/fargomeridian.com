import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsHRCoils() {
  const specifications = {
    "Thickness:": "1.20mm to 25.00mm",
    "Width:": "600mm to 2500mm",
    "Grade & Standard:": "ASTM, IS, JIS, EN, DIN, BS etc. As per customer's requirement"
  };

  return (
    <ProductTemplate
      title="HR Coils"
      image="https://pmisg.com/wp-content/uploads/2016/09/HR-COIL.2-600x530.jpg"
      description="Wide range of Hot-Rolled Coils in variety of standards ranging from Mild Steels to High-Tensile strength steels are available. Variable sizes of cut sheets, coils and various surface finishes such as Black finish, Pickled finish etc can be supplied as per customer's requirement."
      specifications={specifications}
    />
  );
}