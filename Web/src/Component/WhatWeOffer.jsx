import { FaPaintRoller, FaPalette, FaCouch, FaCrown } from 'react-icons/fa';

const WhatWeOffer = () => {
  const services = [
    {
      icon: <FaPaintRoller className="text-3xl text-[#56131B]" />,
      title: "Modern Interior Design",
      description: "Contemporary designs that blend clean lines with innovative concepts, creating spaces that feel both current and timeless."
    },
    {
      icon: <FaPalette className="text-3xl text-[#56131B]" />,
      title: "Personalized Styling",
      description: "Tailored design solutions that reflect your unique personality and lifestyle, ensuring every space feels authentically yours."
    },
    {
      icon: <FaCouch className="text-3xl text-[#56131B]" />,
      title: "Elegant & Functional Spaces",
      description: "Beautiful interiors that work as hard as they look, combining aesthetic appeal with practical, everyday functionality."
    },
    {
      icon: <FaCrown className="text-3xl text-[#56131B]" />,
      title: "Timeless Aesthetic",
      description: "Designs that transcend trends, creating spaces that will feel elegant and relevant for years to come."
    }
  ];

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F4F0]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-medium text-[#56131B] mb-6">
            What We Offer
          </h2>
          <div className="w-24 h-1 bg-[#A77F60] mx-auto mb-8"></div>
          <p className="text-lg text-[#5A5A5A] max-w-2xl mx-auto">
            Discover the pillars of our design philosophy that transform ordinary spaces into extraordinary sanctuaries.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group text-center p-8 rounded-xl bg-[#F8F4F0] border border-[#E3C8AE] hover:border-[#A77F60] transition-all duration-300 hover:shadow-xl"
            >
              {/* Icon Container */}
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                {service.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-playfair font-medium text-[#56131B] mb-4">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-[#5A5A5A] leading-relaxed">
                {service.description}
              </p>
              
              {/* Decorative Element */}
              <div className="w-12 h-0.5 bg-[#A77F60] mx-auto mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom Decorative Elements */}
        <div className="flex justify-center mt-16 space-x-4">
          <div className="w-3 h-3 rounded-full bg-[#A77F60]/30"></div>
          <div className="w-3 h-3 rounded-full bg-[#56131B]/30"></div>
          <div className="w-3 h-3 rounded-full bg-[#A77F60]/30"></div>
          <div className="w-3 h-3 rounded-full bg-[#56131B]/30"></div>
        </div>
      </div>
    </div>
  );
};

export default WhatWeOffer;