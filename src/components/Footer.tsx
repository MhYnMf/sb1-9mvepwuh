import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="tech-heading text-xl font-bold gradient-text">
                AI AutoFlow
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming businesses with intelligent AI automation solutions. 
              Streamline operations, boost efficiency, and unlock growth potential.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">AI Chatbots</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Phone Receptionist</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">CRM Integration</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Booking Systems</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">About Us</Link></li>
              <li><Link to="/packages" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Pricing</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">FAQ</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-sm">hello@aiautoflow.com</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <MessageCircle className="h-4 w-4 text-blue-400" />
                <span className="text-sm">WhatsApp & Telegram</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} AI AutoFlow. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;