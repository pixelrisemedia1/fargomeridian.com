import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Building2, Globe2, Users, Award } from "lucide-react";

const COMPANY = "Fargo Meridian Pte. Ltd.";
const SHORT = "Fargo Meridian";

export default function AssociatedOperation() {
  return (
    <div>
      <div className="bg-[#FDF5E6] py-8 border-b border-orange-100">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">
          Associated Operation & Global Networks
        </h1>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="prose prose-gray max-w-none mb-12">
          <p className="text-lg text-gray-700 leading-relaxed">
            {SHORT} has developed a comprehensive operational ecosystem that combines strategic processing facilities with an extensive global network. Our integrated approach ensures consistent quality, reliable supply chains, and responsive service to customers worldwide.
          </p>
        </div>

        {/* Key Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6 text-[#E8712B]" />
            </div>
            <h3 className="text-lg font-bold text-[#3a3a3a] mb-2">Processing Facility</h3>
            <p className="text-sm text-gray-600">
              11-acre facility in Tanjung Langsat, Malaysia equipped with modern recycling and processing technology
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Globe2 className="w-6 h-6 text-[#E8712B]" />
            </div>
            <h3 className="text-lg font-bold text-[#3a3a3a] mb-2">Global Reach</h3>
            <p className="text-sm text-gray-600">
              Presence in 15+ countries across Asia, Europe, Middle East, and the Americas
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-[#E8712B]" />
            </div>
            <h3 className="text-lg font-bold text-[#3a3a3a] mb-2">Expert Team</h3>
            <p className="text-sm text-gray-600">
              60+ years combined experience in metals and minerals trading
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-[#E8712B]" />
            </div>
            <h3 className="text-lg font-bold text-[#3a3a3a] mb-2">Quality Assurance</h3>
            <p className="text-sm text-gray-600">
              ISO-compliant processes ensuring consistent product quality and specifications
            </p>
          </div>
        </div>

        {/* Two Main Sections */}
        <div className="grid md:grid-cols-2 gap-8">
          <Link
            to={createPageUrl("ProcessingFacility")}
            className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all"
          >
            <div className="h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=500&fit=crop"
                alt="Processing Facility"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#3a3a3a] mb-3 group-hover:text-[#E8712B] transition-colors">
                Processing Facility
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our state-of-the-art facility in Malaysia processes ferrous and non-ferrous metals, steel skull, and slag. With advanced separation technology and experienced management, we deliver high-quality materials to steel mills and smelters.
              </p>
              <span className="text-[#E8712B] font-medium group-hover:underline">
                Learn More →
              </span>
            </div>
          </Link>

          <Link
            to={createPageUrl("GlobalNetworks")}
            className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all"
          >
            <div className="h-64 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&h=500&fit=crop"
                alt="Global Networks"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-[#3a3a3a] mb-3 group-hover:text-[#E8712B] transition-colors">
                Global Networks
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our strategic presence at major ports and industrial hubs worldwide ensures seamless logistics and timely delivery. From Singapore to Rotterdam, we maintain strong partnerships across continents.
              </p>
              <span className="text-[#E8712B] font-medium group-hover:underline">
                View Network →
              </span>
            </div>
          </Link>
        </div>

        {/* Bottom Content */}
        <div className="mt-12 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-[#3a3a3a] mb-4">Integrated Operations</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The synergy between our processing capabilities and global network creates a competitive advantage for our customers. We can source raw materials, process them to exact specifications, and deliver to any major port with full traceability and quality documentation.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our operations team works closely with suppliers and customers to optimize logistics, minimize lead times, and ensure cost-effective solutions. Whether you need spot purchases or long-term supply contracts, {SHORT} delivers reliable service backed by decades of industry expertise.
          </p>
        </div>
      </div>
    </div>
  );
}