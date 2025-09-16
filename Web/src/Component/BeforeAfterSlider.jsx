import { useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (event) => {
    if (!isDragging) return;
    
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleTouchMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.touches[0].clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const transformations = [
    {
      before: "/p1-before.jpg",
      after: "/p1-after.jpg",
      title: "Modern Living Room Transformation",
      description: "From dated to divine - creating a cozy yet contemporary living space"
    },
    {
      before: "/p5-before.jpg",
      after: "/p5-after.jpg",
      title: "Kitchen Elegance Makeover",
      description: "Transforming a functional kitchen into a culinary masterpiece"
    },
    {
      before: "/p3-before.jpg",
      after: "/p3-after.jpg",
      title: "Bedroom Bliss Redesign",
      description: "Crafting a serene sanctuary for restful nights and rejuvenating mornings"
    },
    {
      before: "/p6-before.jpg",
      after: "/p6-after.jpg",
      title: "Bathroom Retreat Revamp",
      description: "Turning a basic bathroom into a luxurious spa-like retreat"
    },
    {
        before: "/p2-before.jpg",
        after: "/p2-after.jpg",
        title: "Dining Room Delight",
        description: "Elevating dining experiences with elegant and functional design"
    },
    {
        before: "/p4-before.jpg",
        after: "/p4-after.jpg",
        title: "Outdoor Oasis Creation",
        description: "Transforming outdoor spaces into inviting retreats for relaxation and entertainment"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % transformations.length);
    setSliderPosition(50);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + transformations.length) % transformations.length);
    setSliderPosition(50);
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F4F0]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-medium text-[#56131B] mb-6">
            Transformations That Inspire
          </h2>
          <div className="w-24 h-1 bg-[#A77F60] mx-auto mb-8"></div>
          <p className="text-lg text-[#5A5A5A] max-w-2xl mx-auto">
            Witness the magic of our design process through these stunning before and after transformations.
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative bg-white rounded-2xl shadow-xl p-8 border border-[#E3C8AE]">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-[#56131B] text-[#E3C8AE] rounded-full flex items-center justify-center hover:bg-[#71142A] transition-all duration-300 shadow-lg"
          >
            <FaArrowLeft />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-[#56131B] text-[#E3C8AE] rounded-full flex items-center justify-center hover:bg-[#71142A] transition-all duration-300 shadow-lg"
          >
            <FaArrowRight />
          </button>

          {/* Before-After Slider */}
          <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
          >
            {/* After Image */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={transformations[currentSlide].after}
                alt="After transformation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Before Image */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={transformations[currentSlide].before}
                alt="Before transformation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Slider Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#56131B] cursor-col-resize z-10"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#56131B] rounded-full flex items-center justify-center shadow-lg">
                <div className="flex space-x-1">
                  <FaArrowLeft className="text-[#E3C8AE] text-sm" />
                  <FaArrowRight className="text-[#E3C8AE] text-sm" />
                </div>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 bg-[#56131B]/90 text-[#E3C8AE] px-3 py-1 rounded-md text-sm font-medium">
              BEFORE
            </div>
            <div className="absolute top-4 right-4 bg-[#A77F60]/90 text-white px-3 py-1 rounded-md text-sm font-medium">
              AFTER
            </div>
          </div>

          {/* Slide Info */}
          <div className="text-center mt-6">
            <h3 className="text-2xl font-playfair font-medium text-[#56131B] mb-2">
              {transformations[currentSlide].title}
            </h3>
            <p className="text-[#5A5A5A]">
              {transformations[currentSlide].description}
            </p>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {transformations.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setSliderPosition(50);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-[#56131B]" : "bg-[#A77F60]/50 hover:bg-[#A77F60]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Instruction Text */}
        <p className="text-center text-[#5A5A5A] mt-6 italic">
          Drag the slider handle or use arrows to see the transformation
        </p>
      </div>
    </div>
  );
};

export default BeforeAfterSlider;