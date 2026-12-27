import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";

function Banner() {
  const buttonRef = useRef(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleClick = (e) => {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement("span");
      ripple.className = "absolute bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 animate-ripple";
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      button.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 1000);
    };

    button.addEventListener("click", handleClick);
    return () => button.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="relative w-full h-[500px] md:h-[500px] lg:h-[540px] bg-[#d3aa8b] mt-[-48px] overflow-hidden border-b-1 border-[#71142A] shadow-md" style={{borderBottomRightRadius: "100px"}}>
      
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/noise.png')]"></div>
      </div>

      {/* Content */}
      <div className="absolute mt-33 left-4 md:left-5 lg:left-10 text-[#71142A] max-w-[90%] md:max-w-xl lg:max-w-2xl z-10 sm:max-w-md">
        <h1 className="text-4xl sm:text-4xl md:text-6xl lg:text-7xl mb-2 md:mb-3 font-medium drop-shadow-md animate-fadeIn">
          Welcome to <span className="text-[#56131B]">StylishSanctuaries</span>
        </h1>
        
        <h4 className="font-oregano text-xl md:text-2xl lg:text-3xl mb-3 md:mb-4 animate-fadeIn delay-100 sm:text-md">
          Where modern elegance meets timeless comfort!
        </h4>
        
        <p className="text-base md:text-lg lg:text-xl max-w-full md:max-w-lg lg:max-w-xl leading-relaxed animate-fadeIn delay-200">
          At StylishSanctuaries, we believe every space should be a reflection
          of your personality and a retreat from the ordinary.
        </p>

        {/* Enhanced Button */}
        <button
          ref={buttonRef}
          className="relative mt-6 md:mt-8 bg-gradient-to-r from-[#56131B] via-[#ac3651] to-[#56131B] text-[#E3C8AE] px-6 py-2 md:px-8 md:py-3 lg:px-10 lg:py-3 rounded-full font-oregano text-base md:text-lg lg:text-xl tracking-wide shadow-md hover:shadow-[0_10px_25px_rgba(172,54,81,0.4)] transition-all duration-300 ease-in-out overflow-hidden group border-2 border-[#71142A] hover:scale-105 animate-fadeIn delay-300"
        >
          <span className="absolute -inset-8 md:-inset-12 bg-gradient-to-r from-[#56131B]/30 via-[#ac3651]/80 to-[#56131B]/30 rotate-12 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></span>
          <Link to={'/gallery'} className="relative flex items-center justify-center gap-2">
            Explore Our Designs
            <svg className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 transition-transform group-hover:translate-x-2" 
                 fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </button>
      </div>

      {/* Enhanced Image with gradient overlay */}
      <div className="absolute right-0 h-full w-[65%] min-w-[300px]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#d3aa8b] to-transparent z-0"></div>
        <img
          className="w-full h-full object-cover object-left"
          src="/banner.jpg"
          alt="Luxury interior design with elegant furniture"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default Banner;