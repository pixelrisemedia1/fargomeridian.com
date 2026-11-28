import React from "react";
import AboutSidebar from "../components/about/AboutSidebar";

const COMPANY = "Fargo Meridian Pte. Ltd.";
const SHORT = "Fargo Meridian";

export default function ExecutiveDirectorMessage() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">
          Executive Director's Message
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <AboutSidebar active="director" />
        <div className="flex-1">
          <div className="flex flex-col md:flex-row gap-8 mb-8 items-start">
            <img
              src="/fargomeridian.com/assets/source-image-08.png"
              alt="Evgeni Lerner - Executive Director"
              className="w-48 h-60 object-cover rounded-lg shadow-md shrink-0 mx-auto md:mx-0"
            />
            <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
              <p>Dear Visitor,</p>
              <p>
                Warm welcome to our website. I encourage you to explore our full website, in particular our wide range of products and services.
              </p>
              <p>
                {COMPANY} is and will always remain true to its mission, vision and core values. I invite you to partner with our company and enjoy mutual growth together, as we always believe in the win-win philosophy, which leads to long-term relationships.
              </p>
              <p>
                {SHORT} is always engaged in finding new business possibilities and partners. I look forward to your proposals in partnering with us. Please feel free to email us at{" "}
                <a href="mailto:info@fargomeridian.com" className="text-[#E8712B] hover:underline">info@fargomeridian.com</a>{" "}
                or call me / our managing director directly, or reach me at{" "}
                <a href="mailto:e.lerner@fargomeridian.com" className="text-[#E8712B] hover:underline">e.lerner@fargomeridian.com</a>.
              </p>
              <p>
                I would like to extend my gratitude to all our Customers, Vendors, Service Providers, Bankers and JV Partners etc for their continuous support to our company.
              </p>
              <p>I wish you a meaningful exploration of our website.</p>
              <p className="mt-6">
                Sincerely yours,<br />
                <strong>Evgeni Lerner</strong><br />
                <strong>Executive Director</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}