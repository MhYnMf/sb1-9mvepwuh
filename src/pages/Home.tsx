import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Bot, 
  Phone, 
  Database, 
  Calendar, 
  Globe, 
  Package,
  ArrowRight,
  CheckCircle,
  Zap,
  Users,
  TrendingUp
} from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: Bot,
      title: 'AI-Powered Chatbots',
      description: 'Intelligent customer support and lead capture systems that work 24/7',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      title: 'AI Phone Receptionist',
      description: 'Professional phone handling for bookings, inquiries, and customer service',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Database,
      title: 'CRM Integration',
      description: 'Seamless synchronization with your existing business systems',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Calendar,
      title: 'Automated Booking',
      description: 'Smart scheduling systems that reduce no-shows and optimize capacity',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: 'Custom Websites',
      description: 'Modern, responsive websites optimized for AI integration',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Package,
      title: 'Service Bundles',
      description: 'Complete automation packages tailored to your industry needs',
      color: 'from-cyan-500 to-purple-500'
    }
  ];

  const benefits = [
    { text: '24/7 Customer Support Availability', icon: CheckCircle },
    { text: 'Reduce Operational Costs by 60%', icon: TrendingUp },
    { text: 'Increase Lead Conversion by 45%', icon: Users },
    { text: 'Seamless System Integration', icon: Zap }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-float mb-8">
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full border border-blue-500/30 mb-8">
                <Zap className="h-4 w-4 mr-2 text-blue-400" />
                <span className="text-sm font-medium text-blue-400">
                  Revolutionary AI Automation Solutions
                </span>
              </div>
            </div>

            <h1 className="tech-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Transform Your Business with
              <span className="gradient-text block mt-2">AI Automation</span>
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              Streamline operations, boost efficiency, and unlock unprecedented growth 
              with our cutting-edge AI automation solutions. From chatbots to complete 
              system integration, we make AI work for your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/contact"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 glow-blue flex items-center justify-center"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/packages"
                className="px-8 py-4 bg-transparent border-2 border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500/10 transition-all duration-300 flex items-center justify-center"
              >
                View Packages
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {benefits.map((benefit, index) => (
                <div key={index} className="group">
                  <benefit.icon className="h-8 w-8 mx-auto mb-3 text-blue-400 group-hover:text-purple-400 transition-colors duration-300" />
                  <p className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
                    {benefit.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-5xl font-bold mb-6">
              Our <span className="gradient-text">AI Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive automation services designed to revolutionize how your business operates
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="group relative p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover-glow hover:border-blue-500/50 transition-all duration-300"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${service.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-blue-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
            >
              Learn More About Our Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              Trusted by <span className="gradient-text">Leading Businesses</span>
            </h2>
            <p className="text-xl text-gray-300">
              Join hundreds of companies already transforming their operations with AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 bg-gray-800/30 rounded-xl border border-gray-700">
              <div className="text-4xl font-bold gradient-text mb-2">500+</div>
              <p className="text-gray-300">Projects Completed</p>
            </div>
            <div className="text-center p-8 bg-gray-800/30 rounded-xl border border-gray-700">
              <div className="text-4xl font-bold gradient-text mb-2">98%</div>
              <p className="text-gray-300">Client Satisfaction</p>
            </div>
            <div className="text-center p-8 bg-gray-800/30 rounded-xl border border-gray-700">
              <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
              <p className="text-gray-300">AI Support Available</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-xl p-8 border border-gray-600">
            <blockquote className="text-xl text-center italic text-gray-300 mb-6">
              "AI AutoFlow transformed our customer service completely. Our response times improved by 90% 
              and customer satisfaction scores reached an all-time high. The ROI was evident within the first month."
            </blockquote>
            <div className="text-center">
              <p className="font-semibold text-blue-400">Sarah Chen</p>
              <p className="text-gray-400">CEO, TechStart Solutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">Automate Your Success</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Get a free consultation and discover how AI automation can transform your business operations
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 glow-blue text-lg"
          >
            Start Your AI Journey Today
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;