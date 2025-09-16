import { useState } from 'react';
import { FaPalette, FaCouch, FaRulerCombined, FaShoppingCart, FaLightbulb, FaHandshake } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: <FaPalette className="text-2xl text-[#cd9da3]" />,
      title: "Interior Design Consultation",
      description: "Personalized design concepts tailored to your space and style preferences. We'll create mood boards, color palettes, and layout plans that reflect your vision.",
      features: ["Initial space assessment", "Color scheme development", "Furniture layout planning", "Style direction"],
      price: "Starting at $299",
      image: "https://i.pinimg.com/736x/4a/70/f4/4a70f405a23e39c21903499e2f00a47e.jpg"
    },
    {
      icon: <FaCouch className="text-2xl text-[#cd9da3]" />,
      title: "Full Space Transformation",
      description: "Complete room makeovers from concept to completion. We handle everything from design to installation, creating cohesive and functional spaces.",
      features: ["Complete design package", "Furniture selection", "Accessory curation", "Project management"],
      price: "Starting at $1,499",
      image: "https://i.pinimg.com/736x/63/03/9d/63039d883f7d0bb57567f61e580f78c4.jpg"
    },
    {
      icon: <FaRulerCombined className="text-2xl text-[#cd9da3]" />,
      title: "Custom Furniture Design",
      description: "Bespoke furniture pieces crafted to perfectly fit your space and style. Unique designs that become statement pieces in your home.",
      features: ["Custom design sketches", "Material selection", "Artisan craftsmanship", "Installation service"],
      price: "Starting at $899",
      image: "https://i.pinimg.com/1200x/be/86/7f/be867f2eb2e8063d93a78c2e873bb17b.jpg"
    },
    {
      icon: <FaShoppingCart className="text-2xl text-[#cd9da3]" />,
      title: "Procurement Service",
      description: "Hassle-free shopping for furniture and decor. We source and acquire pieces from our network of premium suppliers at competitive prices.",
      features: ["Trade discounts", "White-glove delivery", "Assembly service", "Quality assurance"],
      price: "15% of purchase value",
      image: "https://i.pinimg.com/1200x/8f/c8/9e/8fc89e48c1301e0694ab5f165116212f.jpg"
    },
    {
      icon: <FaLightbulb className="text-2xl text-[#cd9da3]" />,
      title: "Lighting Design",
      description: "Strategic lighting plans that enhance ambiance and functionality. From statement chandeliers to subtle accent lighting.",
      features: ["Lighting layout design", "Fixture selection", "Smart home integration", "Installation coordination"],
      price: "Starting at $499",
      image: "https://i.pinimg.com/736x/3a/ba/12/3aba124593c44bb2d4543e717da4357c.jpg"
    },
    {
      icon: <FaHandshake className="text-2xl text-[#cd9da3]" />,
      title: "Commercial Design",
      description: "Professional spaces designed for productivity and brand alignment. Offices, retail spaces, and hospitality environments.",
      features: ["Brand integration", "Space planning", "Employee wellness focus", "Project management"],
      price: "Custom quotes",
      image: "https://i.pinimg.com/1200x/65/e9/2c/65e92cd8ed03c54abd228b98160c4ddd.jpg"
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Discovery Call",
      description: "We discuss your vision, needs, and budget to understand your project scope."
    },
    {
      number: "02",
      title: "Site Visit",
      description: "Our team visits your space to take measurements and assess the environment."
    },
    {
      number: "03",
      title: "Concept Development",
      description: "We create detailed design concepts and present them for your feedback."
    },
    {
      number: "04",
      title: "Implementation",
      description: "We coordinate all aspects of the project from procurement to installation."
    },
    {
      number: "05",
      title: "Reveal Day",
      description: "The exciting moment when your transformed space is revealed!"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8F4F0]">
      {/* Hero Section */}
      <div className="relative w-full h-[60vh] min-h-[500px] overflow-hidden mt-[-53px] border-b-1 border-[#71142A] shadow-lg" style={{borderBottomRightRadius: "100px"}}>
        <div className="absolute inset-0">
          <img
            src="TheTimelessHaven.jpg"
            alt="Luxury interior design services"
            className="w-full h-full object-cover border-b-1 border-[#71142A] shadow-lg"
          />
          
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-playfair font-medium text-[#F8F4F0] mb-6">
              Our Services
            </h1>
            <p className="text-xl text-[#E3C8AE] mb-8 max-w-2xl mx-auto">
              Transforming spaces with elegance, functionality, and personalized style
            </p>
            <div className="w-24 h-1 bg-[#A77F60] mx-auto"></div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-5xl font-playfair font-medium text-[#56131B] mb-6">
            What We Offer
          </h2>
          <p className="text-lg text-[#5A5A5A] max-w-3xl mx-auto">
            From initial concept to final installation, we provide comprehensive design solutions 
            that bring your vision to life with precision and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-[#E3C8AE] group cursor-pointer"
              onClick={() => setActiveService(index)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#56131B] text-[#E3C8AE] p-3 rounded-full">
                  {service.icon}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-playfair font-medium text-[#56131B] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#5A5A5A] mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="mb-4">
                  {service.features.slice(0, 2).map((feature, i) => (
                    <div key={i} className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-[#A77F60] rounded-full mr-3"></div>
                      <span className="text-sm text-[#5A5A5A]">{feature}</span>
                    </div>
                  ))}
                  {service.features.length > 2 && (
                    <div className="text-sm text-[#A77F60] mt-2">
                      +{service.features.length - 2} more features
                    </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-playfair font-medium text-[#56131B]">
                    {service.price}
                  </span>
                  <button className="bg-[#56131B] text-[#E3C8AE] px-4 py-2 rounded-md text-sm hover:bg-[#3a0d12] transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-5xl font-playfair font-medium text-[#56131B] mb-6">
              Our Process
            </h2>
            <p className="text-lg text-[#5A5A5A] max-w-3xl mx-auto">
              A seamless journey from concept to completion, ensuring every detail reflects your vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-[#56131B] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-playfair font-medium text-[#E3C8AE]">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-medium text-[#56131B] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5A5A5A]">
                  {step.description}
                </p>
                
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-full h-0.5 bg-[#A77F60]/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#A77F60] to-[#A77F60] py-20 mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-5xl font-playfair font-medium text-[#56131B] mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-[#56131B] mb-8">
            Schedule a complimentary consultation and let's create something beautiful together
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link className="bg-[#56131B] text-[#8b5c37] px-8 py-3 rounded-full font-medium hover:bg-[#c19568] transition-colors">
              Book Consultation
            </Link>
            <Link to={'/gallery'} className="border-2 border-[#56131B] text-[#56131B] px-8 py-3 rounded-full font-medium hover:bg-[#946437] hover:text-[#56131B] transition-colors">
              View Portfolio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;