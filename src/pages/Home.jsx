import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { ArrowRight } from "lucide-react";

const COMPANY = "Fargo Meridian Pte. Ltd.";
const SHORT = "Fargo Meridian";

const heroImages = [
  "/fargomeridian.com/assets/source-image-03.png",
  "/fargomeridian.com/assets/source-image-04.png",
  "/fargomeridian.com/assets/source-image-05.png",
  "/fargomeridian.com/assets/source-image-06.png",
  "/fargomeridian.com/assets/source-image-11.png",
  "/fargomeridian.com/assets/source-image-12.png",
  "/fargomeridian.com/assets/source-image-02.png",
  "/fargomeridian.com/assets/source-image-13.png",
  "/fargomeridian.com/assets/source-image-14.png",
  "/fargomeridian.com/assets/source-image-17.png",
  "/fargomeridian.com/assets/source-image-15.png",
  "/fargomeridian.com/assets/source-image-16.png",
];

export default function Home() {
  const [slide, setSlide] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % heroImages.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Slider */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: slide === i ? 1 : 0 }}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              {COMPANY}
            </h1>
            <p className="text-lg md:text-xl text-white/90 drop-shadow">Your Trusted Partner</p>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${slide === i ? "bg-white scale-110" : "bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      {/* Three Cards - vertically stacked */}
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="flex flex-col divide-y divide-gray-100 border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          {/* Company Overview */}
          <div className="bg-white p-8">
            <p className="text-xs font-semibold text-[#E8712B] uppercase tracking-widest mb-2">Company Overview</p>
            <h3 className="text-xl font-semibold text-[#1a1a1a] mb-3" style={{ fontFamily: "Georgia, serif" }}>
              {COMPANY}
            </h3>
            <p className="text-gray-500 text-sm leading-7">
              {COMPANY} is a Singapore-based trading company dealing in Metals, Minerals, Plastics, and Soft Commodities. Our core business encompasses international trading of prime and secondary metal products, ferrous and non-ferrous scrap, and minerals including iron ore and copper ore.
            </p>
            <Link to={createPageUrl("About")} className="inline-flex items-center gap-1.5 mt-5 text-sm text-[#E8712B] font-medium hover:underline">
              Learn more <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Global Networks */}
          <div className="bg-white p-8">
            <p className="text-xs font-semibold text-[#E8712B] uppercase tracking-widest mb-2">Worldwide Presence</p>
            <h3 className="text-xl font-semibold text-[#1a1a1a] mb-3" style={{ fontFamily: "Georgia, serif" }}>
              Global Networks
            </h3>
            <p className="text-gray-500 text-sm leading-7">
              {SHORT} maintains a robust global network across major ports and industrial hubs in Asia, Europe, the Middle East, and the Americas — enabling efficient service and reliable supply chains for our customers worldwide.
            </p>
            <Link to={createPageUrl("GlobalNetworks")} className="inline-flex items-center gap-1.5 mt-5 text-sm text-[#E8712B] font-medium hover:underline">
              View network <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Contact */}
          <div className="bg-white p-8">
            <p className="text-xs font-semibold text-[#E8712B] uppercase tracking-widest mb-2">Get in Touch</p>
            <h3 className="text-xl font-semibold text-[#1a1a1a] mb-3" style={{ fontFamily: "Georgia, serif" }}>
              Contact Us
            </h3>
            <div className="text-gray-500 text-sm leading-7 space-y-0.5">
              <p>463 Crawford Lane, #02-11, Singapore 190463</p>
              <p>Tel: +65 8280 3971</p>
              <p>info@fargomeridian.com &nbsp;·&nbsp; e.lerner@fargomeridian.com</p>
            </div>
            <Link to={createPageUrl("Contact")} className="inline-flex items-center gap-1.5 mt-5 text-sm text-[#E8712B] font-medium hover:underline">
              Contact us <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}