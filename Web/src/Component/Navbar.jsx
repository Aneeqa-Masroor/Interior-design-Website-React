import { useState } from "react";
import { ChevronDown, Menu, X, Search } from "lucide-react";
import { href, Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchError, setSearchError] = useState("");
  const navigate = useNavigate();

  const toggleDropdown = (item) => {
    setDropdown(dropdown === item ? null : item);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchError("");
    
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsOpen(false);
      
      // Clear error after successful navigation
      setTimeout(() => setSearchError(""), 3000);
    } else {
      setSearchError("Please enter a search term");
      setTimeout(() => setSearchError(""), 3000);
    }
  };

  const handleGalleryClick = (e, href) => {
    e.preventDefault();
    navigate(href);
    setDropdown(null);
    setIsOpen(false);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (searchError) setSearchError("");
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { 
      name: "Gallery", 
      href: "/gallery",
      dropdown: [
        { name: "BedRoom", href: "/gallery/bedroom" },
        { name: "BathRoom", href: "/gallery/bathroom" },
        { name: "Dining Hall", href: "/gallery/dining-hall" },
        { name: "Culinary Space", href: "/gallery/culinary-space" },
        { name: "Lounge", href: "/gallery/lounge" },
        { name: "Workspace/Study", href: "/gallery/workspace" },
        { name: "Dressing Suite", href: "/gallery/dressing-suite" },
        { name: "Outdoor Living/Terrace", href: "/gallery/outdoor-living" },
        { name: "Exterior Look" , href: "/gallery/exterior-look"}
      ]
    },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav 
      className="bg-gradient-to-r from-[#56131B] via-[#ac3651] to-[#56131B] text-[#E3C8AE] shadow-lg sticky top-0 z-50 rounded-bl-full"
      style={{ fontFamily: "'Oregano', cursive" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold pl-3">
              StylishSanctuaries
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search designs, styles, rooms..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyPress={handleSearchKeyPress}
                  className="w-full bg-[#F8F4F0]/20 text-[#E3C8AE] placeholder-[#E3C8AE]/70 border border-[#A77F60]/50 rounded-full px-4 py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-[#A77F60] focus:border-transparent transition-all duration-300"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#E3C8AE]/70" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchError("");
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#E3C8AE]/70 hover:text-[#E3C8AE]"
                  >
                    ✕
                  </button>
                )}
              </div>
              {searchError && (
                <div className="absolute top-full left-0 mt-1 text-red-300 text-sm bg-[#56131B]/90 px-3 py-1 rounded-md">
                  {searchError}
                </div>
              )}
            </form>
          </div>

          {/* Desktop Nav (hidden on mobile) */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(link.name)}
                      className="flex items-center hover:text-white transition px-3 py-2"
                    >
                      {link.name}
                      <ChevronDown 
                        className={`ml-1 h-4 w-4 transition-transform ${dropdown === link.name ? "rotate-180" : ""}`}
                      />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {dropdown === link.name && (
                      <div 
                        className="absolute left-0 mt-2 w-48 bg-gradient-to-t from-[#56131B] via-[#ac3651] to-[#56131B] rounded-b-xl shadow-lg py-2 z-50 border border-[#A77F60]/30"
                        onMouseLeave={() => setDropdown(null)}
                      >
                        {link.dropdown.map((item) => (
                          <NavLink
                            key={item.name}
                            to={item.href}
                            className={({ isActive }) => 
                              `block px-4 py-2 hover:bg-[#56131B] hover:rounded-lg hover:text-white transition ${
                                isActive ? "bg-[#56131B]/80 rounded-lg" : ""
                              }`
                            }
                            onClick={(e) => handleGalleryClick(e, item.href)}
                          >
                            {item.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={link.href}
                    className={({ isActive }) => 
                      `hover:text-white transition px-3 py-2 rounded-lg ${
                        isActive ? "text-white font-medium bg-[#56131B]/30" : ""
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                )}
              </div>
            ))}

            {/* Enhanced Book Now Button */}
            <Link 
              to="/book-now" 
              className="bg-gradient-to-r from-[#E3C8AE] to-[#F8F4F0] hover:from-[#A77F60] hover:to-[#E3C8AE] text-[#56131B] px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 font-medium flex items-center space-x-2"
            >
              <span>Book Now</span>
              <svg className="w-4 h-4 transition-transform hover:translate-x-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#E3C8AE] hover:text-white p-2 rounded-lg hover:bg-[#56131B]/30 transition"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (dropdown) */}
      {isOpen && (
        <div className="md:hidden bg-[#71142A] rounded-b-md">
          {/* Mobile Search */}
          <div className="p-4 border-b border-[#A77F60]/30">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search designs, styles, rooms..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onKeyPress={handleSearchKeyPress}
                  className="w-full bg-[#F8F4F0]/20 text-[#E3C8AE] placeholder-[#E3C8AE]/70 border border-[#A77F60]/50 rounded-full px-4 py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-[#A77F60]"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#E3C8AE]/70" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchError("");
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#E3C8AE]/70 hover:text-[#E3C8AE]"
                  >
                    ✕
                  </button>
                )}
              </div>
              {searchError && (
                <div className="mt-2 text-red-300 text-sm bg-[#56131B]/90 px-3 py-1 rounded-md">
                  {searchError}
                </div>
              )}
            </form>
          </div>

          <div className="px-2 py-1"> 
            {navLinks.map((link) => (
              <div key={link.name} className="mb-0"> 
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(link.name)}
                      className="w-full text-left px-3 py-2 hover:bg-[#56131B] hover:text-white flex justify-between items-center rounded-lg"
                    >
                      {link.name}
                      <ChevronDown 
                        className={`h-4 w-4 transition-transform ${dropdown === link.name ? "rotate-180" : ""}`}
                      />
                    </button>
                    {dropdown === link.name && (
                      <div className="pl-4">
                        {link.dropdown.map((item) => (
                          <NavLink
                            key={item.name}
                            to={item.href}
                            className={({ isActive }) => 
                              `block px-3 py-2 hover:bg-[#56131B] hover:text-white rounded-lg ${
                                isActive ? "bg-[#56131B]/80" : ""
                              }`
                            }
                            onClick={(e) => {
                              handleGalleryClick(e, item.href);
                              setIsOpen(false);
                            }}
                          >
                            {item.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={link.href}
                    className={({ isActive }) => 
                      `block px-3 py-2 hover:bg-[#56131B] hover:text-white rounded-lg ${
                        isActive ? "bg-[#56131B]/80" : ""
                      }`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </NavLink>
                )}
              </div>
            ))}
            <Link 
              to="/book-now" 
              className="block w-full bg-gradient-to-r from-[#E3C8AE] to-[#F8F4F0] hover:from-[#A77F60] hover:to-[#E3C8AE] text-[#56131B] px-3 py-2.5 rounded-full my-2 text-center font-medium transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}