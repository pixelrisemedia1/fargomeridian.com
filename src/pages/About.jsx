import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import AboutSidebar from "../components/about/AboutSidebar";

const COMPANY = "Fargo Meridian Pte. Ltd.";
const SHORT = "Fargo Meridian";

export default function About() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">About Us</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <AboutSidebar active="profile" />
        <div className="flex-1">
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <img
              src="/fargomeridian.com/assets/source-image-03.png"
              alt="Aluminium"
              className="w-full h-64 object-cover rounded-lg"
            />
            <img
              src="/fargomeridian.com/assets/source-image-05.png"
              alt="Steel"
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <h2 className="text-2xl font-bold text-[#3a3a3a] mb-6" style={{ fontFamily: "Georgia, serif" }}>Corporate Profile</h2>

          <div className="prose prose-gray max-w-none space-y-5 text-gray-700 leading-relaxed">
            <p>
              <strong>{COMPANY}</strong> is a Singapore-incorporated trading company headquartered at 463 Crawford Lane, Singapore. Established with a commitment to excellence in commodity trading, the company operates across international markets, connecting reputable producers with industrial buyers across Asia, the Middle East, Europe, and beyond.
            </p>
            <p>
              {SHORT} specialises in the international trading of non-ferrous and ferrous metals, including <strong>Aluminium</strong> (Alloys, Ingots, Wire Rod), <strong>Brass</strong> (Ingots, Alloys), <strong>Steel</strong> (Slabs, Billets), and <strong>Copper</strong> (Cathodes). Our sourcing network spans major production centres globally, enabling us to offer competitive pricing, reliable supply, and consistent quality across all product lines.
            </p>
            <p>
              The company's leadership team brings more than 60 years of combined experience in metals and commodity trading. This depth of expertise allows {SHORT} to navigate complex supply chains, provide sound market intelligence, and deliver tailored solutions that meet the specific requirements of each client. Our team operates with a clear understanding of the logistical, regulatory, and commercial demands of cross-border trade.
            </p>
            <p>
              At the core of {SHORT}'s business philosophy is a belief in long-term partnerships built on transparency, integrity, and mutual benefit. We maintain close relationships with our customers, vendors, and banking partners — relationships that have been cultivated over many years and are grounded in consistent performance and open communication.
            </p>
            <p>
              As global commodity markets continue to evolve, {SHORT} remains focused on expanding its product portfolio, strengthening its international network, and delivering value at every stage of the supply chain. We welcome new partnerships and are always open to exploring business opportunities with like-minded organisations around the world.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}