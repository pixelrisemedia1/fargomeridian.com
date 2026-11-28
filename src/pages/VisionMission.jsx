import React from "react";
import AboutSidebar from "../components/about/AboutSidebar";

export default function VisionMission() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">
          Vision / Mission / Core Values & Corporate Culture
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <AboutSidebar active="vision" />
        <div className="flex-1 space-y-12">
          {/* Vision */}
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-[#3a3a3a] mb-4">Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                To remain prominent international player in International Trade & Recycling business in order to provide full customer satisfaction by way of delivering quality products & services.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=250&fit=crop"
              alt="Vision"
              className="w-full md:w-80 h-48 object-cover rounded-lg"
            />
          </div>

          {/* Mission */}
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-[#3a3a3a] mb-4">Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                Always remain in practice of principles of "3R" – Reuse, Reduce and Recycle in our Processing & Trading activities in order to ensure our finite natural resources are used effectively in a sustainable way.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop"
              alt="Recycle"
              className="w-full md:w-80 h-48 object-cover rounded-lg"
            />
          </div>

          {/* Core Values */}
          <div className="flex flex-col md:flex-row gap-6 items-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-[#3a3a3a] mb-4">Core Values</h2>
              <p className="text-gray-700 leading-relaxed">
                Adhere to the principles of absolute Honesty, Integrity and Fairness in dealings with our vendors, customers, bankers and all stake holders. Working in Team for continuous improvement & innovations in our dealings. Remain focused & working towards our organizational goals, vision and mission.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop"
              alt="Core Values"
              className="w-full md:w-80 h-48 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}