import { useState, useEffect, useRef } from 'react';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';

const Slider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);

  const collections = [
    {
      id: 1,
      title: "The Timeless Haven",
      description: "Warm elegance meets modern sophistication and comfort.",
      image: "/TheTimelessHaven.jpg"
    },
    {
      id: 2,
      title: "The Marble Grace Bath",
      description: "Gray and white luxury blending modern design with serenity.",
      image: "/TheMarbleGraceBath.jpg"
    },
    {
      id: 3,
      title: "The Silverstone Kitchen",
      description: "Gray and white luxury blending modern style with serenity.",
      image: "/TheSilverstoneKitchen.jpg"
    },
    {
      id: 4,
      title: "The Pastel Dream Study",
      description: "Pastel hues meet modern design, inspiring creativity and focus.",
      image: "/ThePastelDreamStudy.jpg"
    },
    {
      id: 5,
      title: "Serene Haven",
      description: "A chic outdoor retreat where modern luxury meets natural tranquility.",
      image: "/Serene.jpg"
    },
    {
      id: 6,
      title: "Teal Elegance Lounge",
      description: "A chic fusion of teal vibrance and white sophistication for modern living.",
      image: "/TealEleganceLounge.jpg"
    },
    {
      id: 7,
      title: "Sky Serenity Suite",
      description: "A calming blend of sky blue elegance and modern sophistication.",
      image: "/SkySerenity.jpg"
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % collections.length);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [collections.length]);

  const handlePrev = () => {
    clearInterval(intervalRef.current);
    setActiveIndex(prev => (prev - 1 + collections.length) % collections.length);
    restartAutoPlay();
  };

  const handleNext = () => {
    clearInterval(intervalRef.current);
    setActiveIndex(prev => (prev + 1) % collections.length);
    restartAutoPlay();
  };

  const restartAutoPlay = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % collections.length);
    }, 5000);
  };

  return (
    <div className="w-full">
      {/* Centered Heading Section */}
      <div className="max-w-4xl mx-auto text-center px-4 mt-18 mb-10">
        <h1 className="text-5xl md:text-6xl font-cookie font-medium text-[#56131B] mb-4">
            Explore Our Exclusive Collections
        </h1>
        <div className="w-24 h-1 bg-[#A77F60] mx-auto"></div>
      </div>  

      {/* Slider Container */}
      <div className="flex justify-center items-center w-full py-4 px-4">
        <div className="relative w-full max-w-5xl h-[500px] overflow-hidden rounded-3xl shadow-2xl border-2 border-[#E3C8AE]/30">
          {/* Main slider content */}
          <div ref={sliderRef} className="w-full h-full relative">
            {collections.map((collection, index) => (
              <div
                key={collection.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.83,0,0.17,1)] ${index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#56131B]/20 via-[#56131B]/10 to-transparent z-10"></div>
                
                {/* Image */}
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                />
                
                {/* Text content */}
                <div className="absolute bottom-1/3 left-16 transform translate-y-1/2 z-20 max-w-md">
                  <h2 className="text-5xl font-playfair font-semibold text-[#F8F4F0] mb-4 drop-shadow-lg">
                    {collection.title}
                  </h2>
                  <p className="text-lg text-[#E3C8AE] mb-8 font-light leading-relaxed">
                    {collection.description}
                  </p>
                  
                </div>
              </div>
            ))}
          </div>

          {/* Vertical navigation */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 flex flex-col items-center space-y-6">
            <button 
              onClick={handlePrev}
              className="p-3 rounded-full bg-[#F8F4F0]/90 hover:bg-[#F8F4F0] text-[#56131B] transition-all duration-300 shadow-md hover:shadow-lg hover:scale-110"
            >
              <FiChevronUp size={24} />
            </button>
            
            {/* Custom dot indicators */}
            <div className="flex flex-col items-center space-y-4">
              {collections.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setActiveIndex(index);
                    restartAutoPlay();
                  }}
                  className={`relative w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-[#F8F4F0] scale-150' : 'bg-[#F8F4F0]/50 hover:bg-[#F8F4F0]/80'}`}
                >
                  {index === activeIndex && (
                    <span className="absolute inset-0 rounded-full bg-[#F8F4F0] animate-ping opacity-30"></span>
                  )}
                </button>
              ))}
            </div>
            
            <button 
              onClick={handleNext}
              className="p-3 rounded-full bg-[#F8F4F0]/90 hover:bg-[#F8F4F0] text-[#56131B] transition-all duration-300 shadow-md hover:shadow-lg hover:scale-110"
            >
              <FiChevronDown size={24} />
            </button>
          </div>

          {/* Bottom thumbnails */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 w-3/4 max-w-2xl h-24 flex justify-center space-x-4">
            {collections.map((collection, index) => (
              <div
                key={collection.id}
                onClick={() => {
                  setActiveIndex(index);
                  restartAutoPlay();
                }}
                className={`flex-shrink-0 w-24 h-full rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${index === activeIndex ? 'ring-2 ring-[#F8F4F0] scale-110' : 'opacity-70 hover:opacity-90 hover:scale-105'} shadow-md`}
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;