import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageGallery({ images, isOpen, onClose, initialIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  React.useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, isOpen]);

  if (!isOpen) return null;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
      >
        <X className="w-8 h-8" />
      </button>

      <button
        onClick={goToPrevious}
        className="absolute left-4 text-white hover:text-gray-300 transition-colors"
      >
        <ChevronLeft className="w-12 h-12" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 text-white hover:text-gray-300 transition-colors"
      >
        <ChevronRight className="w-12 h-12" />
      </button>

      <div className="max-w-5xl w-full">
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
        />
        <div className="text-center mt-4 text-white">
          <p className="text-lg font-medium">{images[currentIndex].alt}</p>
          <p className="text-sm text-gray-300 mt-1">
            Image {currentIndex + 1} of {images.length} (ID: {images[currentIndex].id})
          </p>
        </div>
        
        {/* Thumbnail strip */}
        <div className="flex gap-2 mt-6 overflow-x-auto pb-2 justify-center">
          {images.map((img, idx) => (
            <button
              key={img.id}
              onClick={() => setCurrentIndex(idx)}
              className={`shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all ${
                idx === currentIndex ? "border-[#E8712B] scale-110" : "border-transparent opacity-50 hover:opacity-100"
              }`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}