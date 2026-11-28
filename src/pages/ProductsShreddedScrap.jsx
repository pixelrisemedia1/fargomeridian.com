import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsShreddedScrap() {
  return (
    <ProductTemplate
      title="Shredded Scrap/Ball Mill Scrap"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-83.jpg"
    >
      <div className="grid grid-cols-3 gap-4 mt-8">
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/2-7.jpg"
          alt="Shredded Scrap 2"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/1-18.jpg"
          alt="Shredded Scrap 3"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
        <img
          src="https://pmisg.com/wp-content/uploads/2016/09/3-1.jpg"
          alt="Shredded Scrap 4"
          className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50"
        />
      </div>
    </ProductTemplate>
  );
}