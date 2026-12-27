import { Link } from "react-router-dom";
import BeforeAfterSlider from "../Component/BeforeAfterSlider";
import Story from "../Component/Story";
import WhatWeOffer from "../Component/WhatWeOffer";

const About = () => {
  return (
    <>
    <div className="relative w-full h-screen overflow-hidden mt-[-55px]" >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero.jpg" 
          alt="Elegant interior design"
          className="w-full h-[520px] object-cover border-b-1 border-[#71142A] shadow-lg" style={{borderBottomRightRadius: "100px"}}
        />
        <div className="absolute w-full h-[520px] inset-0 bg-gradient-to-r from-[#56131B]/20 via-[#ac3651]/10 to-[#56131B]/20" style={{borderBottomRightRadius: "100px"}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-medium text-[#8a5d3e] mb-3 leading-tight text-shadow-sm">
            Designing Spaces That
            <span className="text-[#8a5d3e]">Feel Like Home</span>
          </h1>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-[#c49979] mb-2 max-w-2xl mx-auto leading-relaxed font-light text-shadow-sm">
            At StylishSanctuaries, we believe every space should reflect elegance, 
            comfort, and personality.
          </p>

          {/* Decorative Elements */}
          <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="w-16 h-0.5 bg-[#8a5d3e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#9e6f50]"></div>
            <div className="w-16 h-0.5 bg-[#8a5d3e]"></div>
          </div>

          {/* CTA Button */}
          <Link to={'/gallery'} className="bg-[#8a5d3e] hover:bg-[#945d39] text-[#56131B] px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 hover:shadow-xl hover:translate-y-[-2px]">
            Discover Our Gallery
          </Link>
        </div>
      </div>

    </div>

    <Story />
    <WhatWeOffer />
    <BeforeAfterSlider />
    
   </>
    
  );
};

export default About;