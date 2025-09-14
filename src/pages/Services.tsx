import React from 'react';
import { 
  Bot, 
  Phone, 
  Database, 
  Calendar, 
  Globe, 
  Package,
  CheckCircle,
  ArrowRight,
  Zap,
  Clock,
  Users,
  BarChart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: Bot,
      title: 'AI-Powered Chatbots',
      description: 'Intelligent customer support and lead capture systems',
      features: [
        'Natural language processing for human-like conversations',
        '24/7 customer support availability',
        'Lead qualification and capture automation',
        'Multi-platform integration (website, social media)',
        'Custom training on your business data',
        'Seamless handoff to human agents when needed'
      ],
      benefits: {
        efficiency: '85% faster response times',
        cost: '60% reduction in support costs',
        satisfaction: '92% customer satisfaction rate'
      },
      useCases: [
        'E-commerce customer inquiries',
        'Appointment scheduling',
        'Product recommendations',
        'Order status updates',
        'FAQ handling'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      title: 'AI Phone Receptionist',
      description: 'Professional phone handling for bookings and inquiries',
      features: [
        'Natural voice interactions with customers',
        'Appointment booking and rescheduling',
        'Call routing to appropriate departments',
        'Message taking and transcription',
        'Multiple language support',
        'Integration with existing phone systems'
      ],
      benefits: {
        efficiency: '100% call answer rate',
        cost: '70% lower than human receptionist',
        satisfaction: '89% customer approval rate'
      },
      useCases: [
        'Medical practice appointments',
        'Restaurant reservations',
        'Service bookings',
        'General inquiries',
        'Emergency routing'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Database,
      title: 'CRM Integration & Synchronization',
      description: 'Seamless data flow between all your business systems',
      features: [
        'Real-time data synchronization',
        'Custom API integrations',
        'Automated lead scoring and routing',
        'Contact management automation',
        'Sales pipeline optimization',
        'Reporting and analytics dashboards'
      ],
      benefits: {
        efficiency: '95% data accuracy improvement',
        cost: '50% time savings on data entry',
        satisfaction: '40% increase in sales velocity'
      },
      useCases: [
        'Salesforce integration',
        'HubSpot synchronization',
        'Custom CRM connections',
        'Marketing automation',
        'Customer journey tracking'
      ],
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Calendar,
      title: 'Automated Booking Systems',
      description: 'Smart scheduling that optimizes capacity and reduces no-shows',
      features: [
        'Intelligent scheduling algorithms',
        'Automatic confirmation and reminders',
        'Buffer time management',
        'Recurring appointment handling',
        'Cancellation and rescheduling automation',
        'Calendar integration (Google, Outlook, etc.)'
      ],
      benefits: {
        efficiency: '80% reduction in no-shows',
        cost: '65% less administrative time',
        satisfaction: '25% increase in booking rate'
      },
      useCases: [
        'Healthcare appointments',
        'Consulting sessions',
        'Service appointments',
        'Event bookings',
        'Resource scheduling'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: 'Custom Website Development',
      description: 'Modern, responsive websites optimized for AI integration',
      features: [
        'Mobile-first responsive design',
        'AI chatbot integration ready',
        'SEO optimization for better visibility',
        'Fast loading speeds (< 3 seconds)',
        'Security best practices implementation',
        'Content management system integration'
      ],
      benefits: {
        efficiency: '200% increase in page speed',
        cost: '45% more leads generated',
        satisfaction: '99.9% uptime guarantee'
      },
      useCases: [
        'Business websites with AI chat',
        'E-commerce platforms',
        'Service booking portals',
        'Corporate websites',
        'Landing pages for campaigns'
      ],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Package,
      title: 'Complete Service Bundles',
      description: 'Comprehensive automation packages for different industries',
      features: [
        'Industry-specific solution packages',
        'End-to-end implementation',
        'Training and onboarding included',
        'Ongoing support and maintenance',
        'Performance monitoring and optimization',
        'Scalable solutions that grow with you'
      ],
      benefits: {
        efficiency: '300% ROI within 6 months',
        cost: '30% package discount vs individual services',
        satisfaction: '100% implementation success rate'
      },
      useCases: [
        'Healthcare practice automation',
        'Restaurant management system',
        'E-commerce complete solution',
        'Professional services package',
        'Real estate automation'
      ],
      color: 'from-cyan-500 to-purple-500'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="tech-heading text-4xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text">AI Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Comprehensive AI automation solutions designed to transform your business operations, 
            increase efficiency, and drive growth across every touchpoint.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={index} className={`${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} lg:flex items-center gap-12`}>
                <div className="lg:w-1/2 mb-8 lg:mb-0">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${service.color} mb-6`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-4 text-white">
                    {service.title}
                  </h2>
                  <p className="text-xl text-gray-300 mb-8">
                    {service.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                      <Clock className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                      <p className="text-sm font-semibold text-white">{service.benefits.efficiency}</p>
                      <p className="text-xs text-gray-400">Efficiency Gain</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                      <BarChart className="h-6 w-6 mx-auto mb-2 text-green-400" />
                      <p className="text-sm font-semibold text-white">{service.benefits.cost}</p>
                      <p className="text-xs text-gray-400">Cost Savings</p>
                    </div>
                    <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                      <Users className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                      <p className="text-sm font-semibold text-white">{service.benefits.satisfaction}</p>
                      <p className="text-xs text-gray-400">Success Rate</p>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  <div className="bg-gray-800/30 rounded-xl p-8 border border-gray-700">
                    <h3 className="text-xl font-semibold mb-6 text-white">Key Features</h3>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-lg font-semibold mb-4 text-white">Common Use Cases</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.useCases.map((useCase, caseIndex) => (
                        <span 
                          key={caseIndex}
                          className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-500/30"
                        >
                          {useCase}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-text">Technical Specifications</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our solutions are built on cutting-edge technology stacks for maximum performance and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700">
              <Zap className="h-10 w-10 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-lg font-semibold mb-2 text-white">99.9% Uptime</h3>
              <p className="text-gray-400 text-sm">Enterprise-grade reliability with redundant systems</p>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700">
              <Database className="h-10 w-10 mx-auto mb-4 text-blue-400" />
              <h3 className="text-lg font-semibold mb-2 text-white">Secure Data</h3>
              <p className="text-gray-400 text-sm">Bank-level encryption and compliance standards</p>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700">
              <Globe className="h-10 w-10 mx-auto mb-4 text-green-400" />
              <h3 className="text-lg font-semibold mb-2 text-white">Global CDN</h3>
              <p className="text-gray-400 text-sm">Lightning-fast performance worldwide</p>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-xl border border-gray-700">
              <Package className="h-10 w-10 mx-auto mb-4 text-purple-400" />
              <h3 className="text-lg font-semibold mb-2 text-white">API Ready</h3>
              <p className="text-gray-400 text-sm">RESTful APIs for seamless integrations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss which AI automation solutions are perfect for your specific needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
              View Pricing Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;