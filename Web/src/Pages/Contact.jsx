import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaPinterest, FaFacebook } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <FaPhone className="text-2xl text-[#A77F60]" />,
      title: "Phone",
      content: "+1 (555) 123-4567",
      description: "Mon-Fri from 9am to 6pm"
    },
    {
      icon: <FaEnvelope className="text-2xl text-[#A77F60]" />,
      title: "Email",
      content: "hello@stylishsanctuaries.com",
      description: "We'll respond within 24 hours"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl text-[#A77F60]" />,
      title: "Studio",
      content: "123 Design Avenue",
      subcontent: "Beverly Hills, CA 90210",
      description: "By appointment only"
    },
    {
      icon: <FaClock className="text-2xl text-[#A77F60]" />,
      title: "Hours",
      content: "Monday - Friday: 9AM - 6PM",
      subcontent: "Saturday: 10AM - 4PM",
      description: "Sunday: Closed"
    }
  ];

  const services = [
    "Interior Design Consultation",
    "Full Space Transformation",
    "Custom Furniture Design",
    "Procurement Service",
    "Lighting Design",
    "Commercial Design"
  ];

  return (
    <div className="min-h-screen bg-[#F8F4F0]">
      {/* Hero Section */}
      <div className="relative w-full h-[50vh] min-h-[430px] overflow-hidden mt-[-55px]">
        <div className="absolute inset-0">
          <img
            src="/hero.jpg"
            alt="Contact us - Stylish Sanctuaries"
            className="w-full h-full object-cover border-b-1 border-[#71142A] shadow-lg" style={{borderBottomRightRadius: "100px"}}
          />
         
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-playfair font-medium text-[#9b6c3d] mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-[#E3C8AE] mb-8 max-w-2xl mx-auto">
              Let's create something beautiful together. We're here to bring your vision to life.
            </p>
            <div className="w-24 h-1 bg-[#A77F60] mx-auto"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl font-playfair font-medium text-[#56131B] mb-8">
              Let's Start Your Project
            </h2>
            <p className="text-lg text-[#5A5A5A] mb-12 leading-relaxed">
              Ready to transform your space? Fill out the form or reach out directly. 
              We're excited to learn about your project and discuss how we can create 
              your perfect sanctuary together.
            </p>

            <div className="space-y-8">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-playfair font-medium text-[#56131B] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-lg text-[#5A5A5A] font-medium">{item.content}</p>
                    {item.subcontent && (
                      <p className="text-lg text-[#5A5A5A]">{item.subcontent}</p>
                    )}
                    <p className="text-sm text-[#A77F60] mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="mt-12">
              <h3 className="text-2xl font-playfair font-medium text-[#56131B] mb-6">
                Follow Our Work
              </h3>
              <div className="flex space-x-6">
                <a href="#" className="w-12 h-12 bg-[#56131B] rounded-full flex items-center justify-center text-[#E3C8AE] hover:bg-[#3a0d12] transition-colors">
                  <FaInstagram className="text-xl" />
                </a>
                <a href="#" className="w-12 h-12 bg-[#56131B] rounded-full flex items-center justify-center text-[#E3C8AE] hover:bg-[#3a0d12] transition-colors">
                  <FaPinterest className="text-xl" />
                </a>
                <a href="#" className="w-12 h-12 bg-[#56131B] rounded-full flex items-center justify-center text-[#E3C8AE] hover:bg-[#3a0d12] transition-colors">
                  <FaFacebook className="text-xl" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#E3C8AE]">
            <h3 className="text-3xl font-playfair font-medium text-[#56131B] mb-8 text-center">
              Send us a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#56131B] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#D1C7BC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A77F60] focus:border-transparent transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#56131B] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#D1C7BC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A77F60] focus:border-transparent transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#56131B] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#D1C7BC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A77F60] focus:border-transparent transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-[#56131B] mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#D1C7BC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A77F60] focus:border-transparent transition-colors"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#56131B] mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-[#D1C7BC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A77F60] focus:border-transparent transition-colors resize-none"
                  placeholder="Tell us about your project and vision..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#56131B] text-[#E3C8AE] py-4 rounded-lg font-medium hover:bg-[#3a0d12] transition-colors transform hover:scale-105 duration-300"
              >
                Send Message
              </button>

              <p className="text-sm text-[#5A5A5A] text-center">
                We'll get back to you within 24 hours. Your privacy is important to us.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-playfair font-medium text-[#56131B] mb-6">
              Visit Our Studio
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-2xl mx-auto">
              Schedule a visit to our design studio and experience our work firsthand
            </p>
          </div>

          {/* Map placeholder - you can integrate Google Maps here */}
          <div className="bg-gradient-to-br from-[#F8F4F0] to-[#E3C8AE] rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <FaMapMarkerAlt className="text-4xl text-[#56131B] mx-auto mb-4" />
              <p className="text-lg text-[#56131B] font-medium">123 Design Avenue</p>
              <p className="text-[#5A5A5A]">Beverly Hills, CA 90210</p>
              <button className="mt-4 bg-[#56131B] text-[#E3C8AE] px-6 py-2 rounded-lg hover:bg-[#3a0d12] transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;