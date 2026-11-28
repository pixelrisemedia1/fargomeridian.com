import React from "react";
import ProductTemplate from "../components/products/ProductTemplate";

export default function ProductsGranules() {
  return (
    <ProductTemplate
      title="Granules"
      image="https://pmisg.com/wp-content/uploads/2016/09/collage-94.jpg"
      description="Secondary Plastic Granules produced from various types of secondary/scrap plastic material."
    >
      <div className="grid grid-cols-3 gap-4 mt-8">
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01532.jpg" alt="Granules 2" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01533.jpg" alt="Granules 3" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01536.jpg" alt="Granules 4" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01537.jpg" alt="Granules 5" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01538.jpg" alt="Granules 6" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01544.jpg" alt="Granules 7" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01546.jpg" alt="Granules 8" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01548.jpg" alt="Granules 9" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
        <img src="https://pmisg.com/wp-content/uploads/2016/09/DSC01551.jpg" alt="Granules 10" className="w-full h-48 object-contain rounded-lg shadow-md bg-gray-50" />
      </div>
    </ProductTemplate>
  );
}