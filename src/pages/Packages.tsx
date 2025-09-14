import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  X, 
  Star, 
  ArrowRight,
  Zap,
  Bot,
  Phone,
  Database,
  Calendar,
  Globe,
  Headphones
} from 'lucide-react';

const Packages = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const packages = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started with AI automation',
      monthlyPrice: 299,
      yearlyPrice: 2990,
      setupFee: 499,
      popular: false,
      features: [
        'Basic AI Chatbot (up to 1,000 conversations/month)',
        'Website integration',
        'Email support',
        'Basic analytics dashboard',
        'Standard response templates',
        '2 integrations included'
      ],
      limitations: [
        'No phone receptionist',
        'Limited customization',
        'Basic reporting only'
      ],
      color: 'from-blue-500 to-cyan-500',
      icon: Bot
    },
    {
      name: 'Professional',
      description: 'Comprehensive solution for growing businesses',
      monthlyPrice: 699,
      yearlyPrice: 6990,
      setupFee: 999,
      popular: true,
      features: [
        'Advanced AI Chatbot (up to 5,000 conversations/month)',
        'AI Phone Receptionist (up to 500 calls/month)',
        'CRM Integration (2 platforms)',
        'Automated booking system',
        'Custom website integration',
        'Priority email + chat support',
        'Advanced analytics & reporting',
        'Custom training on your data',
        '5 integrations included'
      ],
      limitations: [
        'Limited to 2 CRM platforms',
        'Standard voice options'
      ],
      color: 'from-purple-500 to-pink-500',
      icon: Zap
    },
    {
      name: 'Enterprise',
      description: 'Full-scale automation for large organizations',
      monthlyPrice: 1499,
      yearlyPrice: 14990,
      setupFee: 2499,
      popular: false,
      features: [
        'Unlimited AI Chatbot conversations',
        'Unlimited AI Phone Receptionist calls',
        'Multiple CRM integrations (unlimited)',
        'Advanced booking & scheduling system',
        'Custom website development',
        'Dedicated account manager',
        '24/7 phone + chat support',
        'White-label solutions available',
        'Custom AI model training',
        'API access & custom integrations',
        'Advanced security & compliance',
        'Unlimited integrations'
      ],
      limitations: [],
      color: 'from-green-500 to-teal-500',
      icon: Database
    }
  ];

  const addOns = [
    {
      name: 'Additional CRM Integration',
      monthlyPrice: 99,
      description: 'Connect another CRM or business system'
    },
    {
      name: 'Custom Voice Training',
      monthlyPrice: 199,
      description: 'Personalized voice model for phone receptionist'
    },
    {
      name: 'Advanced Analytics Package',
      monthlyPrice: 149,
      description: 'Detailed reporting and business insights'
    },
    {
      name: 'Priority Support Upgrade',
      monthlyPrice: 99,
      description: '24/7 support with guaranteed 1-hour response'
    }
  ];

  const getPrice = (pkg: typeof packages[0]) => {
    return billingPeriod === 'monthly' ? pkg.monthlyPrice : pkg.yearlyPrice;
  };

  const getDisplayPrice = (pkg: typeof packages[0]) => {
    const price = getPrice(pkg);
    return billingPeriod === 'monthly' ? price : Math.floor(price / 12);
  };

  const getSavings = (pkg: typeof packages[0]) => {
    return billingPeriod === 'yearly' ? Math.floor(((pkg.monthlyPrice * 12) - pkg.yearlyPrice) / (pkg.monthlyPrice * 12) * 100) : 0;
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="tech-heading text-4xl md:text-6xl font-bold mb-6">
            Choose Your <span className="gradient-text">AI Package</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
            Transparent pricing with no hidden fees. All packages include setup, training, and ongoing support.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span className={`${billingPeriod === 'monthly' ? 'text-white' : 'text-gray-400'} font-medium`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span className={`${billingPeriod === 'yearly' ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
            </button>
            <span className={`${billingPeriod === 'yearly' ? 'text-white' : 'text-gray-400'} font-medium`}>
              Yearly
            </span>
            {billingPeriod === 'yearly' && (
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Save up to 17%
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`relative bg-gray-800/30 rounded-2xl border ${
                  pkg.popular ? 'border-purple-500 scale-105' : 'border-gray-700'
                } p-8 hover-glow transition-all duration-300`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${pkg.color} mb-6`}>
                  <pkg.icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-gray-400 mb-6">{pkg.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl font-bold text-white">${getDisplayPrice(pkg)}</span>
                    <span className="text-gray-400 ml-2">/month</span>
                  </div>
                  {billingPeriod === 'yearly' && (
                    <div className="text-sm text-green-400">
                      Save {getSavings(pkg)}% with yearly billing
                    </div>
                  )}
                  <div className="text-sm text-gray-400 mt-1">
                    Setup fee: ${pkg.setupFee}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                  {pkg.limitations.map((limitation, limitIndex) => (
                    <li key={limitIndex} className="flex items-start space-x-3 opacity-60">
                      <X className="h-5 w-5 text-red-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-400 text-sm">{limitation}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`block w-full py-3 px-6 rounded-lg font-semibold text-center transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 transform hover:scale-105 glow-purple'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              <span className="gradient-text">Optional Add-ons</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Enhance your package with additional features and capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <div 
                key={index}
                className="bg-gray-800/30 rounded-xl p-6 border border-gray-700 hover-glow transition-all duration-300"
              >
                <h3 className="text-lg font-semibold text-white mb-2">{addon.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{addon.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-400">${addon.monthlyPrice}</span>
                  <span className="text-gray-400 text-sm">/month</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              Feature <span className="gradient-text">Comparison</span>
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-gray-800/30 rounded-xl border border-gray-700">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="p-4 text-left text-white font-semibold">Feature</th>
                  <th className="p-4 text-center text-white font-semibold">Starter</th>
                  <th className="p-4 text-center text-white font-semibold">Professional</th>
                  <th className="p-4 text-center text-white font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-700/50">
                  <td className="p-4 text-gray-300">AI Chatbot Conversations</td>
                  <td className="p-4 text-center text-gray-400">1,000/month</td>
                  <td className="p-4 text-center text-gray-400">5,000/month</td>
                  <td className="p-4 text-center text-green-400">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="p-4 text-gray-300">AI Phone Receptionist</td>
                  <td className="p-4 text-center"><X className="h-5 w-5 text-red-400 mx-auto" /></td>
                  <td className="p-4 text-center text-gray-400">500 calls/month</td>
                  <td className="p-4 text-center text-green-400">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="p-4 text-gray-300">CRM Integrations</td>
                  <td className="p-4 text-center text-gray-400">2</td>
                  <td className="p-4 text-center text-gray-400">2</td>
                  <td className="p-4 text-center text-green-400">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-700/50">
                  <td className="p-4 text-gray-300">Support Level</td>
                  <td className="p-4 text-center text-gray-400">Email</td>
                  <td className="p-4 text-center text-gray-400">Email + Chat</td>
                  <td className="p-4 text-center text-green-400">24/7 Dedicated</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              Pricing <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Can I change my package later?",
                answer: "Yes, you can upgrade or downgrade your package at any time. Changes take effect at the beginning of your next billing cycle."
              },
              {
                question: "Are there any hidden fees?",
                answer: "No hidden fees ever. The only costs are the monthly subscription, one-time setup fee, and any optional add-ons you choose."
              },
              {
                question: "What's included in the setup fee?",
                answer: "Setup includes AI training on your data, system integration, testing, and launch. Plus comprehensive training for your team."
              },
              {
                question: "Do you offer custom packages?",
                answer: "Yes, we create custom solutions for unique requirements. Enterprise clients often need specialized configurations."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-2">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Book a free consultation to discuss which package is perfect for your business needs
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 glow-blue text-lg"
          >
            Book Free Consultation
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Packages;