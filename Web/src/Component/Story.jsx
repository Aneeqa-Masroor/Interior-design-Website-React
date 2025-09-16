const Story = () => {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F4F0]">
      <div className="max-w-6xl mx-auto">
        {/* Our Story & Philosophy Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          
          {/* Our Story Section */}
          <div className="relative">
            <div className="absolute -top-27 -left-4 w-24 h-24 bg-[#A77F60]/10 rounded-full z-0"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-playfair font-medium text-[#56131B] mb-5">
                Our Story
              </h2>
              <div className="w-16 h-1 bg-[#A77F60] mb-8"></div>
              <p className="text-lg text-[#5A5A5A] leading-relaxed mb-6">
                At StylishSanctuaries, our journey began with a simple belief — that every space should be more than just beautiful, it should feel like home. What started as a personal love for design and the art of creating calming, stylish interiors soon grew into a mission: to craft spaces that inspire comfort, elegance, and individuality.
              </p>
              <p className="text-lg text-[#5A5A5A] leading-relaxed">
                From cozy corners to sophisticated living spaces, we've dedicated ourselves to blending timeless aesthetics with modern functionality. StylishSanctuaries isn't just about interiors — it's about creating sanctuaries where life's best moments unfold.
              </p>
            </div>
          </div>

          {/* Philosophy Section */}
          <div className="relative">
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#56131B]/10 rounded-full z-0"></div>
            
            <div className="relative z-10 bg-white p-10 rounded-xl shadow-sm border border-[#7f2e41]">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#A77F60] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[#F8F4F0]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                
                <h3 className="text-2xl font-playfair font-medium text-[#56131B] mb-4">
                  Our Philosophy
                </h3>
                <div className="w-12 h-0.5 bg-[#A77F60] mx-auto mb-6"></div>
                <p className="text-lg text-[#5A5A5A] leading-relaxed">
                  "At StylishSanctuaries, we believe true design goes beyond aesthetics. Our philosophy is simple: create interiors that balance luxury with livability. Every space we design is thoughtfully crafted to look stunning while feeling warm, inviting, and unmistakably personal — a sanctuary you'll love coming home to."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Values Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Our Mission Section */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#56131B]/10 rounded-full z-0"></div>
            
            <div className="relative z-10 bg-white p-10 rounded-xl shadow-sm border border-[#7f2e41]">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#56131B] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[#F8F4F0]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                  </svg>
                </div>
                
                <h3 className="text-2xl font-playfair font-medium text-[#56131B] mb-4">
                  Our Mission
                </h3>
                <div className="w-12 h-0.5 bg-[#A77F60] mx-auto mb-6"></div>
                <p className="text-lg text-[#5A5A5A] leading-relaxed">
                  To transform ordinary spaces into extraordinary sanctuaries by blending innovative design with timeless elegance. We're committed to creating environments that reflect your unique personality while providing the comfort and functionality that make a house a true home.
                </p>
              </div>
            </div>
          </div>

          {/* Our Values Section */}
          <div className="relative">
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#A77F60]/10 rounded-full z-0"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-playfair font-medium text-[#56131B] mb-5">
                Our Values
              </h2>
              <div className="w-16 h-1 bg-[#A77F60] mb-8"></div>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-[#A77F60] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <p className="text-lg text-[#5A5A5A]">
                    <strong className="text-[#56131B]">Authenticity:</strong> Designs that truly reflect who you are
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-[#A77F60] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <p className="text-lg text-[#5A5A5A]">
                    <strong className="text-[#56131B]">Excellence:</strong> Uncompromising quality in every detail
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-[#A77F60] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <p className="text-lg text-[#5A5A5A]">
                    <strong className="text-[#56131B]">Innovation:</strong> Pushing boundaries while honoring tradition
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-[#A77F60] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <p className="text-lg text-[#5A5A5A]">
                    <strong className="text-[#56131B]">Sustainability:</strong> Mindful design that respects our world
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Story;