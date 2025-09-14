import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageCircle,
  Calendar,
  Send,
  CheckCircle,
  User,
  Building,
  Briefcase
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
    urgency: 'normal'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const services = [
    'AI Chatbot Development',
    'AI Phone Receptionist',
    'CRM Integration',
    'Automated Booking System',
    'Custom Website Development',
    'Complete Service Bundle',
    'Other/Custom Solution'
  ];

  const budgetRanges = [
    'Under $1,000/month',
    '$1,000 - $2,500/month',
    '$2,500 - $5,000/month',
    '$5,000 - $10,000/month',
    'Over $10,000/month',
    'Not sure yet'
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="tech-heading text-4xl md:text-6xl font-bold mb-6">
            Let's <span className="gradient-text">Get Started</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Ready to transform your business with AI automation? Get in touch for a free consultation and discover how we can help you achieve your goals.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex gap-12">
            {/* Contact Form */}
            <div className="lg:w-2/3 mb-12 lg:mb-0">
              <div className="bg-gray-800/30 rounded-xl p-8 border border-gray-700">
                <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        <User className="h-4 w-4 inline mr-2" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        <Mail className="h-4 w-4 inline mr-2" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                        <Building className="h-4 w-4 inline mr-2" />
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Your company"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                        <Phone className="h-4 w-4 inline mr-2" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                        <Briefcase className="h-4 w-4 inline mr-2" />
                        Service Interested In *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-2">
                        Budget Range
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-gray-300 mb-2">
                      Project Timeline
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {['urgent', 'normal', 'flexible'].map((option) => (
                        <label key={option} className="flex items-center p-3 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors duration-300">
                          <input
                            type="radio"
                            name="urgency"
                            value={option}
                            checked={formData.urgency === option}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                            formData.urgency === option 
                              ? 'border-blue-500 bg-blue-500' 
                              : 'border-gray-400'
                          }`}></div>
                          <span className="text-white capitalize">
                            {option === 'urgent' ? 'ASAP (1-2 weeks)' : 
                             option === 'normal' ? 'Standard (2-4 weeks)' : 
                             'Flexible (1-2 months)'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      placeholder="Tell us about your project, current challenges, and what you hope to achieve with AI automation..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitted}
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 glow-blue flex items-center justify-center"
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-5 w-5 ml-2" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="lg:w-1/3">
              <div className="space-y-8">
                {/* Contact Details */}
                <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-bold text-white mb-6">Get In Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-blue-400" />
                      <span className="text-gray-300">hello@aiautoflow.com</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-blue-400" />
                      <span className="text-gray-300">+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-blue-400" />
                      <span className="text-gray-300">San Francisco, CA</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-blue-400" />
                      <span className="text-gray-300">Mon-Fri, 9AM-6PM PST</span>
                    </div>
                  </div>
                </div>

                {/* Quick Contact */}
                <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-bold text-white mb-6">Quick Contact</h3>
                  <div className="space-y-4">
                    <a
                      href="https://wa.me/15551234567"
                      className="flex items-center p-3 bg-green-600/20 rounded-lg border border-green-500/30 hover:bg-green-600/30 transition-colors duration-300 group"
                    >
                      <MessageCircle className="h-6 w-6 text-green-400 mr-3" />
                      <div>
                        <p className="text-white font-medium">WhatsApp</p>
                        <p className="text-green-400 text-sm group-hover:text-green-300">Chat instantly</p>
                      </div>
                    </a>
                    
                    <a
                      href="https://t.me/aiautoflow"
                      className="flex items-center p-3 bg-blue-600/20 rounded-lg border border-blue-500/30 hover:bg-blue-600/30 transition-colors duration-300 group"
                    >
                      <Send className="h-6 w-6 text-blue-400 mr-3" />
                      <div>
                        <p className="text-white font-medium">Telegram</p>
                        <p className="text-blue-400 text-sm group-hover:text-blue-300">Message us</p>
                      </div>
                    </a>

                    <button
                      className="w-full flex items-center justify-center p-3 bg-purple-600/20 rounded-lg border border-purple-500/30 hover:bg-purple-600/30 transition-colors duration-300 group"
                    >
                      <Calendar className="h-6 w-6 text-purple-400 mr-3" />
                      <div>
                        <p className="text-white font-medium">Book Consultation</p>
                        <p className="text-purple-400 text-sm group-hover:text-purple-300">Schedule a call</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Response Time */}
                <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl p-6 border border-blue-500/30">
                  <h3 className="text-xl font-bold text-white mb-4">Response Time</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Email inquiries:</span>
                      <span className="text-blue-400 font-medium">Within 2 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Urgent requests:</span>
                      <span className="text-blue-400 font-medium">Within 30 minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Phone calls:</span>
                      <span className="text-blue-400 font-medium">Business hours only</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Visit Our Office</h2>
            <p className="text-gray-300">Located in the heart of San Francisco's tech district</p>
          </div>
          
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div className="aspect-video bg-gray-700 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <p className="text-white font-medium">Interactive Map</p>
                <p className="text-gray-400 text-sm mt-2">123 Innovation Street, San Francisco, CA 94105</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;