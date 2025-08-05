import React from 'react';

const PartnersSection = () => {
  const partners = [
    { name: "Skill India", logo: "🇮🇳" },
    { name: "NSDC", logo: "📚" },
    { name: "IIT Madras", logo: "🎓" },
    { name: "MERC", logo: "⚡" },
    { name: "NIELIT", logo: "💻" },
    { name: "AICTE", logo: "🏛️" }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
          Proud partner of leading government bodies
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="text-center">
              <div className="text-4xl mb-2">{partner.logo}</div>
              <p className="text-sm font-medium text-gray-700">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;