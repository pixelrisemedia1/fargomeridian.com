import React, { useState } from "react";
import ProductSidebar from "./ProductSidebar";
import ImageGallery from "./ImageGallery";

export default function ProductTemplate({ title, image, description, specifications, children }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  // Collect all images from the page
  const collectImages = () => {
    const images = [];
    let imageId = 1;

    // Add main image
    if (image) {
      images.push({
        id: `${title.replace(/\s+/g, '-').toLowerCase()}-${imageId}`,
        src: image,
        alt: `${title} - Main Image`,
      });
      imageId++;
    }

    // Extract images from children
    const extractFromElement = (element) => {
      if (!element) return;
      
      if (React.isValidElement(element)) {
        if (element.type === 'img') {
          images.push({
            id: `${title.replace(/\s+/g, '-').toLowerCase()}-${imageId}`,
            src: element.props.src,
            alt: element.props.alt || `${title} - Image ${imageId}`,
          });
          imageId++;
        }
        
        if (element.props && element.props.children) {
          React.Children.forEach(element.props.children, extractFromElement);
        }
      }
    };

    React.Children.forEach(children, extractFromElement);
    return images;
  };

  const allImages = collectImages();

  const openGallery = (index) => {
    setGalleryStartIndex(index);
    setGalleryOpen(true);
  };

  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">{title}</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <ProductSidebar />
        <div className="flex-1">
          {image && (
            <div className="mb-8">
              <img
                src={image}
                alt={title}
                className="w-full max-w-2xl mx-auto rounded-lg shadow-lg cursor-pointer hover:opacity-90 transition-opacity"
                style={{ objectFit: 'contain' }}
                onClick={() => openGallery(0)}
              />
            </div>
          )}
          {description && (
            <div className="prose prose-gray max-w-none mb-8">
              <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
            </div>
          )}
          {specifications && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#3a3a3a] mb-4">{title} Specification:</h3>
              <table className="w-full border-collapse border border-gray-300">
                <tbody>
                  {Object.entries(specifications).map(([key, value]) => (
                    <tr key={key} className="border-b border-gray-300">
                      <td className="p-3 font-semibold bg-gray-50 border-r border-gray-300 w-1/3">{key}</td>
                      <td className="p-3">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-gray-600 mt-4 italic">Grades & Specification can be supplied as per customer's request.</p>
            </div>
          )}
          {!specifications && (description || children) && (
            <p className="text-gray-600 italic mb-6">Grades & Specification can be supplied as per customer's request.</p>
          )}
          {children && (
            <div
              onClick={(e) => {
                if (e.target.tagName === 'IMG') {
                  const imgIndex = allImages.findIndex(img => img.src === e.target.src);
                  if (imgIndex >= 0) openGallery(imgIndex);
                }
              }}
            >
              {children}
            </div>
          )}
        </div>
      </div>

      <ImageGallery
        images={allImages}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        initialIndex={galleryStartIndex}
      />
    </div>
  );
}