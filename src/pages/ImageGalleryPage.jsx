import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, Trash2, Search } from "lucide-react";

// Comprehensive list of all images used throughout this site
const allSiteImages = [
  // Logo and Branding
  { id: "logo-1", src: "/fargomeridian.com/assets/source-image-01.png", alt: "Fargo Meridian Logo (Original)", category: "Branding" },
  { id: "logo-2", src: "/fargomeridian.com/assets/source-image-07.png", alt: "Fargo Meridian Logo", category: "Branding" },

  // About - Corporate Profile
  { id: "about-1", src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop", alt: "Business Meeting", category: "About" },
  { id: "about-2", src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop", alt: "Team Discussion", category: "About" },

  // About - Executive Director's Message
  { id: "exec-director", src: "/fargomeridian.com/assets/source-image-08.png", alt: "Evgeni Lerner - Executive Director", category: "About" },

  // About - Vision / Mission / Core Values
  { id: "vision-1", src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=250&fit=crop", alt: "Vision", category: "About" },
  { id: "vision-2", src: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop", alt: "Mission - Recycle", category: "About" },
  { id: "vision-3", src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop", alt: "Core Values", category: "About" },

  // Global Networks
  { id: "world-map", src: "/fargomeridian.com/assets/source-image-09.png", alt: "World Map with Network Locations", category: "Global Networks" },
  { id: "city-singapore", src: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=500&fit=crop", alt: "Singapore", category: "Global Networks" },
  { id: "city-rotterdam", src: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&h=500&fit=crop", alt: "Rotterdam, Netherlands", category: "Global Networks" },
  { id: "city-shanghai", src: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?w=800&h=500&fit=crop", alt: "Shanghai, China", category: "Global Networks" },
  { id: "city-dubai", src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=500&fit=crop", alt: "Dubai, UAE", category: "Global Networks" },
  { id: "city-losangeles", src: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=800&h=500&fit=crop", alt: "Los Angeles, USA", category: "Global Networks" },
  { id: "city-hamburg", src: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=800&h=500&fit=crop", alt: "Hamburg, Germany", category: "Global Networks" },
  { id: "city-hongkong", src: "/fargomeridian.com/assets/source-image-10.png", alt: "Hong Kong Skyline", category: "Global Networks" },
  { id: "city-mumbai", src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=500&fit=crop", alt: "Mumbai, India", category: "Global Networks" },
  { id: "city-tokyo", src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=500&fit=crop", alt: "Tokyo, Japan", category: "Global Networks" },
  { id: "city-newyork", src: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=500&fit=crop", alt: "New York, USA", category: "Global Networks" },
  { id: "city-busan", src: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&h=500&fit=crop", alt: "Busan, South Korea", category: "Global Networks" },
  { id: "city-antwerp", src: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=800&h=500&fit=crop&sig=antwerp", alt: "Antwerp, Belgium", category: "Global Networks" },
  { id: "city-santos", src: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&h=500&fit=crop", alt: "Santos, Brazil", category: "Global Networks" },
  { id: "city-jebelali", src: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&h=500&fit=crop", alt: "Jebel Ali, UAE", category: "Global Networks" },
  { id: "city-portklang", src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&h=500&fit=crop", alt: "Port Klang, Malaysia", category: "Global Networks" },
  
  // Products - Aluminium
  { id: "prod-aluminium", src: "/fargomeridian.com/assets/source-image-03.png", alt: "Aluminium", category: "Products" },
  { id: "prod-aluminium-alloys", src: "/fargomeridian.com/assets/source-image-11.png", alt: "Aluminium Alloys", category: "Products" },
  { id: "prod-aluminium-ingots", src: "/fargomeridian.com/assets/source-image-12.png", alt: "Aluminium Ingots", category: "Products" },
  { id: "prod-aluminium-wirerod", src: "/fargomeridian.com/assets/source-image-02.png", alt: "Aluminium Wire Rod", category: "Products" },
  // Products - Brass
  { id: "prod-brass", src: "/fargomeridian.com/assets/source-image-04.png", alt: "Brass", category: "Products" },
  { id: "prod-brass-ingots", src: "/fargomeridian.com/assets/source-image-13.png", alt: "Brass Ingots", category: "Products" },
  { id: "prod-brass-alloys", src: "/fargomeridian.com/assets/source-image-14.png", alt: "Brass Alloys", category: "Products" },
  // Products - Steel
  { id: "prod-steel", src: "/fargomeridian.com/assets/source-image-05.png", alt: "Steel", category: "Products" },
  { id: "prod-steel-slabs", src: "/fargomeridian.com/assets/source-image-15.png", alt: "Steel Slabs", category: "Products" },
  { id: "prod-steel-billets", src: "/fargomeridian.com/assets/source-image-16.png", alt: "Steel Billets", category: "Products" },
  // Products - Copper
  { id: "prod-copper", src: "/fargomeridian.com/assets/source-image-06.png", alt: "Copper", category: "Products" },
  { id: "prod-copper-cathodes", src: "/fargomeridian.com/assets/source-image-17.png", alt: "Copper Cathodes", category: "Products" },
];

export default function ImageGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images, setImages] = useState(allSiteImages);
  const [deleteMode, setDeleteMode] = useState(false);
  const [selectedImages, setSelectedImages] = useState(new Set());
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [brokenImages, setBrokenImages] = useState(new Set());

  const categories = ["All", ...new Set(images.map(img => img.category))].sort();
  
  const filteredImages = (selectedCategory === "All" 
    ? images 
    : images.filter(img => img.category === selectedCategory))
    .filter(img => !brokenImages.has(img.id))
    .filter(img => searchQuery === "" || 
      img.alt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.id.toLowerCase().includes(searchQuery.toLowerCase()));

  const handlePasswordSubmit = () => {
    if (passwordInput === "Iriska*280278") {
      setIsAuthenticated(true);
      setDeleteMode(true);
      setShowPasswordPrompt(false);
      setPasswordInput("");
    } else {
      alert("Incorrect password");
      setPasswordInput("");
    }
  };

  const toggleImageSelection = (imageId) => {
    setSelectedImages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(imageId)) {
        newSet.delete(imageId);
      } else {
        newSet.add(imageId);
      }
      return newSet;
    });
  };

  const handleDeleteSelected = () => {
    if (selectedImages.size === 0) {
      alert("No images selected");
      return;
    }
    if (confirm(`Delete ${selectedImages.size} selected image(s) permanently?`)) {
      setImages(prev => prev.filter(img => !selectedImages.has(img.id)));
      setSelectedImages(new Set());
      setDeleteMode(false);
      setIsAuthenticated(false);
    }
  };

  const handleImageError = (imageId) => {
    setBrokenImages(prev => new Set(prev).add(imageId));
  };

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Image Gallery</h1>
        <p className="text-center text-gray-600 mt-2">{images.length} images across the site</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Search bar */}
        <div className="mb-6 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search images by name or ID..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8712B] focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-[#E8712B] text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-orange-50 border border-gray-200"
              }`}
            >
              {cat} ({cat === "All" ? images.length : images.filter(img => img.category === cat).length})
            </button>
          ))}
        </div>

        {/* Results count */}
        {searchQuery && (
          <div className="mb-4 text-center text-gray-600">
            Found {filteredImages.length} image{filteredImages.length !== 1 ? 's' : ''}
          </div>
        )}

        {/* Image grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, idx) => (
            <div
              key={image.id}
              onClick={() => {
                if (deleteMode) {
                  toggleImageSelection(image.id);
                } else {
                  openLightbox(idx);
                }
              }}
              className="relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                onError={() => handleImageError(image.id)}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {deleteMode && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full border-2 border-white bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  {selectedImages.has(image.id) && (
                    <div className="w-4 h-4 rounded-full bg-red-600 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Delete controls at bottom */}
        <div className="mt-12 pt-6 border-t border-gray-200 flex justify-center">
          {!isAuthenticated ? (
            <button
              onClick={() => setShowPasswordPrompt(true)}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              Manage Images
            </button>
          ) : deleteMode ? (
            <div className="flex gap-4 items-center">
              <span className="text-sm text-gray-600">{selectedImages.size} selected</span>
              <button
                onClick={handleDeleteSelected}
                disabled={selectedImages.size === 0}
                className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Delete All Selected
              </button>
              <button
                onClick={() => {
                  setDeleteMode(false);
                  setIsAuthenticated(false);
                  setSelectedImages(new Set());
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          ) : null}
        </div>

        {/* Password prompt modal */}
        {showPasswordPrompt && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Enter Owner Password</h3>
              <p className="text-gray-600 mb-4">Enter password to manage images.</p>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                placeholder="Enter password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
                autoFocus
              />
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => {
                    setShowPasswordPrompt(false);
                    setPasswordInput("");
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePasswordSubmit}
                  className="px-4 py-2 bg-[#E8712B] text-white rounded-lg hover:bg-[#d66325]"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox */}
        {lightboxOpen && !deleteMode && (
          <div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={goToPrevious}
              className="absolute left-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <ChevronLeft className="w-12 h-12" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <ChevronRight className="w-12 h-12" />
            </button>

            <div className="max-w-5xl w-full">
              <img
                src={filteredImages[currentIndex].src}
                alt={filteredImages[currentIndex].alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4 text-white">
                <p className="text-lg font-medium">{filteredImages[currentIndex].alt}</p>
                <p className="text-sm text-gray-300 mt-1">
                  Image {currentIndex + 1} of {filteredImages.length} | Category: {filteredImages[currentIndex].category}
                </p>
              </div>
              
              {/* Thumbnail strip */}
              <div className="flex gap-2 mt-6 overflow-x-auto pb-2 justify-center">
                {filteredImages.slice(Math.max(0, currentIndex - 5), Math.min(filteredImages.length, currentIndex + 6)).map((img, idx) => {
                  const actualIdx = Math.max(0, currentIndex - 5) + idx;
                  return (
                    <button
                      key={img.id}
                      onClick={() => setCurrentIndex(actualIdx)}
                      className={`shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all ${
                        actualIdx === currentIndex ? "border-[#E8712B] scale-110" : "border-transparent opacity-50 hover:opacity-100"
                      }`}
                    >
                      <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}