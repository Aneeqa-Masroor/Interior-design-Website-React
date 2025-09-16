import { FiHeart, FiAward, FiClock, FiLayers, FiSun, FiHome } from 'react-icons/fi';

const DesignFeatures = () => {
  const features = [
    {
      icon: <FiHeart className="group-hover:scale-110 transition-transform" size={28} />,
      title: "Bespoke Designs",
      description: "Tailored to You – Every space is crafted with your personality, lifestyle, and comfort in mind."
    },
    {
      icon: <FiAward className="group-hover:scale-110 transition-transform" size={28} />,
      title: "Premium Materials",
      description: "Only the finest textures, fabrics, and décor elements for a luxurious touch."
    },
    {
      icon: <FiClock className="group-hover:scale-110 transition-transform" size={28} />,
      title: "Modern Meets Timeless",
      description: "A perfect fusion of contemporary style with classic elegance."
    },
    {
      icon: <FiLayers className="group-hover:scale-110 transition-transform" size={28} />,
      title: "Detail-Driven Craftsmanship",
      description: "Every corner, curve, and color designed with meticulous care."
    },
    {
      icon: <FiSun className="group-hover:scale-110 transition-transform" size={28} />,
      title: "Mood-Enhancing Interiors",
      description: "Spaces curated to uplift your mood and inspire creativity."
    },
    {
      icon: <FiHome className="group-hover:scale-110 transition-transform" size={28} />,
      title: "End-to-End Service",
      description: "From concept to final reveal, we handle every step."
    }
  ];

  return (
    <div className="py-28 px-5 sm:px-7 lg:px-9 bg-[#F8F4F0]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-cookie font-medium text-[#71142A] mb-4">
            Our Design Philosophy
          </h1>
          <div className="w-24 h-1 bg-[#A77F60] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white p-4 shadow-sm hover:shadow-lg transition-all duration-300 border border-[#a34a5f] hover:border-[#71142A] overflow-hidden" style={{ borderRadius: '20px 20px 50px 20px'}}
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#c49979]/5 group-hover:bg-[#56131B]/10 transition-colors duration-300 transform rotate-45 origin-bottom-left translate-x-8 -translate-y-8"></div>
              
              {/* Icon container */}
              <div className="w-16 h-16 mb-6 rounded-full bg-[#F8F4F0] flex items-center justify-center text-[#71142A] group-hover:text-[#56131B] transition-colors duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-playfair font-medium text-[#56131B] mb-3">
                {feature.title}
              </h3>
              <p className="text-[#5A5A5A] leading-relaxed">
                {feature.description}
              </p>
              
              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#71142A] group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DesignFeatures;