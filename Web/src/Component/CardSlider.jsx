import { useEffect, useState } from "react";

const CardSlider = () => {
  const cards = [
    { id: 1, image: "/TheTimelessHaven.jpg" },
    { id: 2, image: "/TheSereneLuxeLounge.jpg" },
    { id: 3, image: "/TheSilverstoneKitchen.jpg" },
    { id: 4, image: "/SkySerenity.jpg" },
    { id: 5, image: "/TealEleganceLounge.jpg" },
    { id: 6, image: "/ThePastelDreamStudy.jpg" },
    { id: 7, image: "/Serene.jpg" },
    { id: 8, image: "/TheNoir.jpg" },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const cardsPerView = 5; 

  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % (cards.length - cardsPerView + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [cards.length]);

  // Adjust for mobile view
  const mobileCardsPerView = 2;
  const mobileStartIndex = startIndex % (cards.length - mobileCardsPerView + 1);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl font-playfair font-medium text-[#56131B] text-center mb-12">
          Our Collections
        </h1>
        <div className="w-24 h-1 bg-[#A77F60] mx-auto mb-12"></div>
        
        {/* Desktop View */}
        <div className="hidden md:flex overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${startIndex * (100/cardsPerView)}%)` }}
          >
            {cards.map((card) => (
              <div key={card.id} className="flex-shrink-0 w-1/5 px-3">
                <div className="rounded-xl overflow-hidden transition-all duration-300 border-1 border-[#71142A] hover:border-[#56131B] 
                shadow-[3px_6px_8px_#7f2e41cc] hover:shadow-[5px_10px_12px_rgba(113,20,42,0.4)]">
                  <img 
                    src={card.image} 
                    alt="Interior design collection" 
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden flex overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${mobileStartIndex * (100/mobileCardsPerView)}%)` }}
          >
            {cards.map((card) => (
              <div key={card.id} className="flex-shrink-0 w-1/2 px-2">
                <div className="rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 border-2 border-[#E3C8AE] hover:border-[#A77F60]">
                  <img 
                    src={card.image} 
                    alt="Interior design collection" 
                    className="w-full h-60 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-10 space-x-3">
          {Array.from({ length: cards.length - cardsPerView + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setStartIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === startIndex ? "bg-[#56131B]" : "bg-[#A77F60]/50 hover:bg-[#A77F60]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardSlider;