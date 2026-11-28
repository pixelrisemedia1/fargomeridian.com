import React from "react";
import AboutSidebar from "../components/about/AboutSidebar";

const COMPANY = "Fargo Meridian Pte. Ltd.";

const team = [
  {
    name: "Mr. Rajiv Nair",
    title: "Executive Director & Chief Executive Officer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=250&h=320&fit=crop",
    bio: `Mr. Rajiv Nair holds an MBA from the National University of Singapore and a Bachelor's in Commerce from the University of Mumbai. With over 28 years of experience in global commodities trading, Mr. Nair has led ${COMPANY} through strategic expansion across multiple continents. His expertise in supply chain optimization and strategic partnerships has positioned the company as a leading player in the metals and minerals sector.`,
    education: "MBA (NUS), BCom (University of Mumbai)",
  },
  {
    name: "Ms. Linda Tan",
    title: "Chief Financial Officer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&h=320&fit=crop",
    bio: `Ms. Linda Tan is a Chartered Accountant (CA) and CPA with a Master's degree in Finance from the National University of Singapore. She brings 20 years of financial leadership experience in multinational trading corporations. Ms. Tan oversees all financial operations, risk management, and corporate governance at ${COMPANY}, ensuring sustainable growth and regulatory compliance.`,
    education: "MSc Finance (NUS), CA, CPA",
  },
  {
    name: "Mr. Arjun Mehta",
    title: "Chief Operating Officer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&h=320&fit=crop",
    bio: `Mr. Arjun Mehta holds a Master's degree in Operations Management from the Indian Institute of Management and a Bachelor's in Metallurgical Engineering from IIT Bombay. With 22 years of operational excellence in the metals industry, he manages all aspects of procurement, logistics, and quality assurance. His innovative approach to process optimization has significantly enhanced operational efficiency.`,
    education: "MBA Operations (IIM Ahmedabad), BE Metallurgical Engineering (IIT Bombay)",
  },
  {
    name: "Mr. Kevin Lim",
    title: "Director of Business Development",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=250&h=320&fit=crop",
    bio: `Mr. Kevin Lim earned his MBA from INSEAD and holds a Bachelor's degree in International Trade from Singapore Management University. He has 17 years of experience developing strategic partnerships across Asia-Pacific and Middle Eastern markets. Mr. Lim leads expansion initiatives and cultivates key relationships with international stakeholders and trading partners.`,
    education: "MBA (INSEAD), BA International Trade (SMU)",
  },
  {
    name: "Ms. Priya Chandran",
    title: "Director of Logistics & Supply Chain",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=250&h=320&fit=crop",
    bio: `Ms. Priya Chandran holds a Master's in Supply Chain Management from the National University of Singapore and is certified in Six Sigma Black Belt. With 16 years in logistics management, she ensures seamless coordination of global shipments and maintains our extensive network of shipping partners. Her expertise in port operations and customs compliance is invaluable to our operations.`,
    education: "MSc Supply Chain Management (NUS), Six Sigma Black Belt",
  },
];

export default function Management() {
  return (
    <div>
      <div className="bg-white py-8 border-b border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#3a3a3a]">Management</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
        <AboutSidebar active="management" />
        <div className="flex-1 space-y-12">
          {team.map((member) => (
            <div key={member.name} className="flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-48 h-60 object-cover rounded-lg shadow-md mx-auto md:mx-0"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#3a3a3a] mb-1">
                  {member.name}
                </h3>
                <p className="text-[#E8712B] font-semibold mb-2">{member.title}</p>
                <p className="text-sm text-gray-600 italic mb-3">{member.education}</p>
                <p className="text-gray-700 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}