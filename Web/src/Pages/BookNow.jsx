import { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, MapPin, Home, CheckCircle } from "lucide-react";

function BookNow() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    { id: 1, name: "Interior Design Consultation", duration: "1 hour", price: "$99" },
    { id: 2, name: "Full Home Design", duration: "3-4 hours", price: "$299" },
    { id: 3, name: "Room Makeover", duration: "2 hours", price: "$199" },
    { id: 4, name: "Color Scheme Planning", duration: "1.5 hours", price: "$149" },
    { id: 5, name: "Furniture Selection", duration: "2 hours", price: "$179" },
    { id: 6, name: "Custom Design Package", duration: "4+ hours", price: "$499" },
  ];

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#F8F4F0] py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#f8e5d3] rounded-3xl shadow-2xl p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#56131B] mb-4">
              Booking Confirmed!
            </h2>
            <p className="text-lg text-[#71142A] mb-6">
              Thank you for choosing StylishSanctuaries. We're excited to help transform your space!
            </p>
            <div className="bg-[#F8F0E5] rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-semibold text-[#56131B] mb-4">Appointment Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div><strong>Service:</strong> {selectedService}</div>
                <div><strong>Date:</strong> {selectedDate}</div>
                <div><strong>Time:</strong> {selectedTime}</div>
                <div><strong>Duration:</strong> {services.find(s => s.name === selectedService)?.duration}</div>
              </div>
            </div>
            <button
              onClick={() => setIsSubmitted(false)}
              className="bg-gradient-to-r from-[#56131B] via-[#ac3651] to-[#56131B] text-[#E3C8AE] px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F4F0] py-22 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#56131B] mb-4">
            Book Your Design Consultation
          </h1>
          <p className="text-xl text-[#56131B] max-w-2xl mx-auto">
            Let's create your dream space together. Schedule a consultation with our expert designers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold text-[#56131B] mb-6 flex items-center">
              <Calendar className="w-6 h-6 mr-2" />
              Schedule Appointment
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <div>
                <label className=" text-[#56131B] font-semibold mb-2 flex items-center">
                  <Home className="w-4 h-4 mr-2" />
                  Select Service
                </label>
                <select
                  required
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                >
                  <option value="">Choose a service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.name} - {service.duration} ({service.price})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className=" text-[#56131B] font-semibold mb-2 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                  />
                </div>
                <div>
                  <label className=" text-[#56131B] font-semibold mb-2 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Time
                  </label>
                  <select
                    required
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#56131B] border-b-2 border-[#A77F60] pb-2">
                  Your Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className=" text-[#56131B] font-semibold mb-2 flex items-center">
                      <User className="w-4 h-4 mr-2" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className=" text-[#56131B] font-semibold mb-2 flex items-center">
                      <Mail className="w-4 h-4 mr-2" />
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className=" text-[#56131B] font-semibold mb-2 flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="text-[#56131B] font-semibold mb-2 flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      Location
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                      placeholder="City, State"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#56131B] font-semibold mb-2">
                    Project Details (Optional)
                  </label>
                  <textarea
                    rows={3}
                    className="w-full p-3 rounded-xl border-2 border-[#A77F60] bg-white text-[#56131B] focus:border-[#ac3651] focus:outline-none"
                    placeholder="Tell us about your space and design preferences..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#56131B] via-[#ac3651] to-[#56131B] text-[#E3C8AE] py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all duration-300"
              >
                Confirm Booking
              </button>
            </form>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            {/* Why Choose Us */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl">
              <h3 className="text-xl font-bold text-[#56131B] mb-4">Why Choose Us?</h3>
              <div className="space-y-3">
                {[
                  "🎨 Expert designers with 10+ years experience",
                  "🏆 Award-winning interior design solutions",
                  "⏰ Flexible scheduling to fit your needs",
                  "💫 Personalized approach for every client",
                  "📞 24/7 customer support available"
                ].map((item, index) => (
                  <div key={index} className="flex items-center text-[#71142A]">
                    <div className="w-2 h-2 bg-[#ac3651] rounded-full mr-3"></div>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl">
              <h3 className="text-xl font-bold text-[#56131B] mb-4">Contact Information</h3>
              <div className="space-y-3 text-[#71142A]">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 text-[#ac3651]" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 text-[#ac3651]" />
                  <span>hello@stylishsanctuaries.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-3 text-[#ac3651]" />
                  <span>123 Design Street, Creative City</span>
                </div>
              </div>
            </div>

            {/* Emergency Booking */}
            <div className="bg-gradient-to-r from-[#56131B] via-[#ac3651] to-[#56131B] rounded-3xl p-6 shadow-2xl text-[#E3C8AE]">
              <h3 className="text-xl font-bold mb-4">Need Immediate Help?</h3>
              <p className="mb-4">For urgent design consultations or emergency space planning, call us directly:</p>
              <div className="text-center">
                <a href="tel:+15551234567" className="inline-block bg-[#E3C8AE] text-[#56131B] px-6 py-2 rounded-full font-bold hover:bg-[#A77F60] transition-colors">
                  Call Now: (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookNow;