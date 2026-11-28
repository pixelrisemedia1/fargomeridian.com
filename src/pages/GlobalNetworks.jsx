import React, { useState, useEffect } from "react";
import AboutSidebar from "../components/about/AboutSidebar";

const SHORT = "Fargo Meridian";

const ports = [
  { name: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=500&fit=crop" },
  { name: "Rotterdam", country: "Netherlands", lat: 51.9244, lng: 4.4777, image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&h=500&fit=crop" },
  { name: "Shanghai", country: "China", lat: 31.2304, lng: 121.4737, image: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?w=800&h=500&fit=crop" },
  { name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=500&fit=crop" },
  { name: "Los Angeles", country: "USA", lat: 34.0522, lng: -118.2437, image: "https://images.unsplash.com/photo-1580655653885-65763b2597d0?w=800&h=500&fit=crop" },
  { name: "Hamburg", country: "Germany", lat: 53.5511, lng: 9.9937, image: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=800&h=500&fit=crop" },
  { name: "Hong Kong", country: "China", lat: 22.302711, lng: 114.177216, image: "/fargomeridian.com/assets/source-image-10.png" },
  { name: "Mumbai", country: "India", lat: 19.0760, lng: 72.8777, image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&h=500&fit=crop" },
  { name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=500&fit=crop" },
  { name: "New York", country: "USA", lat: 40.7128, lng: -74.0060, image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=500&fit=crop" },
  { name: "Busan", country: "South Korea", lat: 35.166668, lng: 129.066666, image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&h=500&fit=crop" },
  { name: "Antwerp", country: "Belgium", lat: 51.260197, lng: 4.402771, image: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=800&h=500&fit=crop&sig=antwerp" },
  { name: "Santos", country: "Brazil", lat: -23.9618, lng: -46.3322, image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&h=500&fit=crop" },
  { name: "Jebel Ali", country: "UAE", lat: 25.0130, lng: 55.1090, image: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&h=500&fit=crop" },
  { name: "Port Klang", country: "Malaysia", lat: 3.0048, lng: 101.3933, image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&h=500&fit=crop" },
];

export default function GlobalNetworks() {
  const [selectedPort, setSelectedPort] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentImageIndex + 1) % ports.length;
      setCurrentImageIndex(nextIndex);
      setSelectedPort(nextIndex);
    }, 3000);
    return () => clearInterval(interval);
  }, [currentImageIndex]);

  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Global Networks</h1>
      </div>

      {/* Full-width layout: Sidebar | Content */}
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-6">

        {/* Left column: About Sidebar + City List */}
        <div className="flex flex-col gap-4 shrink-0">
          <AboutSidebar active="networks" />

          {/* City List - below the sidebar */}
          <div className="w-full md:w-64 bg-white rounded-lg p-3 shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-[#3a3a3a] mb-3 uppercase tracking-wide">Key Ports</h3>
            <div className="space-y-0.5">
              {ports.map((port, idx) => (
                <button
                  key={port.name}
                  onClick={() => { setSelectedPort(idx); setCurrentImageIndex(idx); }}
                  className={`w-full px-2 py-1.5 rounded text-left transition-all text-xs ${
                    selectedPort === idx
                      ? "bg-[#E8712B] text-white font-bold"
                      : "hover:bg-orange-50 text-gray-700"
                  }`}
                >
                  <div className="font-medium leading-tight">{port.name}</div>
                  <div className="opacity-75">{port.country}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 min-w-0">
          {/* Cycling image */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
            <div className="relative h-80">
              <img
                src={ports[currentImageIndex].image}
                alt={ports[currentImageIndex].name}
                className="w-full h-full object-cover transition-opacity duration-1000"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-2xl font-bold text-white">{ports[currentImageIndex].name}</h3>
                <p className="text-white/90">{ports[currentImageIndex].country}</p>
              </div>
            </div>
            <div className="flex justify-center gap-2 py-3 bg-gray-50 flex-wrap px-4">
              {ports.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => { setCurrentImageIndex(idx); setSelectedPort(idx); }}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentImageIndex ? "bg-[#E8712B] w-8" : "bg-gray-300 w-2"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* World Map - full width of content area */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
            <div className="p-3 bg-gray-50 border-b border-gray-200">
              <h2 className="text-base font-bold text-[#3a3a3a] text-center">Our Global Presence</h2>
            </div>
            <img
              src="/fargomeridian.com/assets/source-image-09.png"
              alt="World Map"
              className="w-full h-auto"
            />
          </div>

          <p className="text-gray-700 leading-relaxed">
            {SHORT} has established a robust global network spanning major ports and industrial hubs across Asia, Europe, the Middle East, and the Americas. Our strategic presence enables us to serve customers efficiently and maintain reliable supply chains worldwide.
          </p>
        </div>
      </div>
    </div>
  );
}