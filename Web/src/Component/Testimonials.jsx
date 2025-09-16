import { useState } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Kensington",
      role: "Homeowner, Beverly Hills",
      quote: "StylishSanctuaries transformed our penthouse into a dream. Their attention to detail and exquisite taste is unmatched. Every guest asks who designed our space!",
      image: "/client1.jpg"
    },
    {
      id: 2,
      name: "Michael & Jennifer Lo",
      role: "Tech Entrepreneurs, Silicon Valley",
      quote: "We wanted modern but cozy - they delivered beyond expectations. The team understood our aesthetic perfectly and elevated it with their expertise.",
      image: "/client2.jpg"
    },
    {
      id: 3,
      name: "Eleanor Rothschild",
      role: "Art Collector, New York",
      quote: "Working with Neeqa was an absolute pleasure. They curated pieces that complement our art collection while creating functional, beautiful living spaces.",
      image: "/client3.jpg"
    }
  ];

  const handlePrev = () => {
    setActiveIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev + 1) % testimonials.length);
  };

  return (
    <div className="py-25 px-4 sm:px-6 lg:px-8 bg-[#F8F4F0] mt-22">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-6xl font-playfair font-medium text-[#56131B] mb-4">
            Client Testimonials
          </h1>
          <div className="w-24 h-1 bg-[#A77F60] mx-auto"></div>
        </div>

        <div className="relative bg-white rounded-xl shadow-lg overflow-hidden border border-[#71142A]">
          {/* Testimonial Content */}
          <div className="flex flex-col lg:flex-row">
            {/* Client Image */}
            <div className="lg:w-1/3 h-80 lg:h-auto relative">
              <div className="absolute inset-0 bg-gradient-to-b from-[#56131B]/10 via-[#56131B]/5 to-transparent z-10"></div>
              <img
                src={testimonials[activeIndex].image}
                alt={testimonials[activeIndex].name}
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </div>

            {/* Testimonial Text */}
            <div className="lg:w-2/3 p-8 md:p-12 flex flex-col justify-center">
              <FaQuoteLeft className="text-[#A77F60] text-4xl mb-6" />
              <p className="text-xl md:text-2xl text-[#853548] mb-8 leading-relaxed">
                "{testimonials[activeIndex].quote}"
              </p>
              <div>
                <h4 className="text-2xl font-playfair font-medium text-[#56131B]">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-[#A77F60] uppercase tracking-wider text-sm mt-1">
                  {testimonials[activeIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="absolute bottom-6 right-6 flex space-x-2 z-20">
            <button 
              onClick={handlePrev}
              className="p-2 rounded-full bg-[#F8F4F0] text-[#56131B] hover:bg-[#E3C8AE] transition-colors duration-300 shadow-sm"
            >
              <FaChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              className="p-2 rounded-full bg-[#F8F4F0] text-[#56131B] hover:bg-[#E3C8AE] transition-colors duration-300 shadow-sm"
            >
              <FaChevronRight size={20} />
            </button>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-[#56131B]' : 'bg-[#A77F60]/50 hover:bg-[#A77F60]'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;