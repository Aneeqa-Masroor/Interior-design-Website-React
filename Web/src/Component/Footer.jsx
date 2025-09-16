import { FaInstagram, FaPinterest, FaTwitter, FaEnvelope, FaPhone } from 'react-icons/fa';
import { FiMapPin, FiSend } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#56131B] via-[#ac3651] to-[#56131B] text-[#E3C8AE] py-14 px-6 sm:px-6" style={{borderTopLeftRadius: '7rem'}}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-playfair font-medium mb-4">StylishSanctuaries</h3>
            <p className="mb-6 max-w-md">
              Timeless interiors blending modern elegance with comfort.
            </p>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-xl hover:text-white transition-colors duration-200">
                <FaInstagram />
              </a>
              <a href="#" className="text-xl hover:text-white transition-colors duration-200">
                <FaPinterest />
              </a>
              <a href="#" className="text-xl hover:text-white transition-colors duration-200">
                <FaTwitter />
              </a>
            </div>

            {/* Newsletter Section */}
            <div className="mt-6">
              <h4 className="text-lg font-playfair font-medium mb-3">Join Our Newsletter</h4>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-[#F8F4F0]/10 text-[#E3C8AE] placeholder-[#E3C8AE]/70 border border-[#A77F60]/50 rounded-l px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[#A77F60] w-full"
                />
                <button 
                  type="submit"
                  className="bg-[#A77F60] hover:bg-[#8a5d3e] text-white px-4 rounded-r flex items-center transition-colors duration-300"
                >
                  <FiSend className="mr-1" />
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-playfair font-medium mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors duration-200 flex items-center">
                <span className="mr-2">→</span> Portfolio
              </a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200 flex items-center">
                <span className="mr-2">→</span> Services
              </a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200 flex items-center">
                <span className="mr-2">→</span> About Us
              </a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-playfair font-medium mb-4">Contact</h4>
            <address className="not-italic space-y-3">
              <p className="flex items-center">
                <FiMapPin className="mr-2" /> 123 Design Ave
              </p>
              <p className="flex items-center">
                <FaEnvelope className="mr-2" /> info@stylish.com
              </p>
              <p className="flex items-center">
                <FaPhone className="mr-2" /> (800) 555-1234
              </p>
            </address>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#A77F60]/30 my-8"></div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} StylishSanctuaries</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;