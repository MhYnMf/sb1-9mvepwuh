import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, Clock, DollarSign, Settings, Headphones } from 'lucide-react';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const categories = [
    { id: 'all', name: 'All Questions', icon: Search },
    { id: 'setup', name: 'Setup Process', icon: Settings },
    { id: 'pricing', name: 'Pricing & Billing', icon: DollarSign },
    { id: 'integrations', name: 'Integrations', icon: Settings },
    { id: 'support', name: 'Ongoing Support', icon: Headphones },
    { id: 'timeline', name: 'Timeline', icon: Clock }
  ];

  const faqs = [
    {
      category: 'setup',
      question: 'How long does it take to set up an AI chatbot?',
      answer: 'The setup process typically takes 1-2 weeks from start to launch. This includes initial consultation, AI training on your specific data, integration with your website, testing, and team training. For more complex integrations or custom requirements, it may take 3-4 weeks.'
    },
    {
      category: 'setup',
      question: 'What information do you need to get started?',
      answer: 'We need access to your website, existing customer service materials (FAQs, policies, procedures), CRM login credentials if integration is required, and examples of common customer inquiries. Our team will guide you through the complete onboarding checklist during the initial consultation.'
    },
    {
      category: 'setup',
      question: 'Do I need technical knowledge to use your AI systems?',
      answer: 'Not at all! Our AI solutions are designed to be user-friendly and require no technical expertise. We provide comprehensive training during setup and create intuitive dashboards for monitoring and basic management. Most clients become proficient within the first day of training.'
    },
    {
      category: 'pricing',
      question: 'Are there any hidden fees or additional costs?',
      answer: 'No hidden fees ever. Your monthly subscription covers all software, AI processing, hosting, and standard support. The only additional costs would be optional add-ons you specifically choose or customizations beyond the standard package scope. All costs are discussed and approved upfront.'
    },
    {
      category: 'pricing',
      question: 'Can I change my package or cancel anytime?',
      answer: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time. Package changes take effect at the beginning of your next billing cycle. We do not require long-term contracts, though we offer discounts for annual commitments. Cancellation requires 30 days notice.'
    },
    {
      category: 'pricing',
      question: 'Do you offer discounts for non-profits or startups?',
      answer: 'Yes! We offer 25% discounts for registered non-profit organizations and 15% discounts for early-stage startups (less than 2 years old with under $1M in funding). We also have special educational pricing for schools and universities. Contact us to verify eligibility.'
    },
    {
      category: 'integrations',
      question: 'Which CRM systems do you integrate with?',
      answer: 'We integrate with all major CRM platforms including Salesforce, HubSpot, Pipedrive, Monday.com, Zoho, and many others. We also work with custom CRM systems through API connections. If you have a specific CRM, we can almost certainly integrate with it.'
    },
    {
      category: 'integrations',
      question: 'Can you integrate with my existing website and tools?',
      answer: 'Absolutely! Our AI solutions integrate seamlessly with websites built on any platform (WordPress, Shopify, Squarespace, custom builds, etc.), email marketing tools (Mailchimp, Constant Contact, etc.), booking systems (Calendly, Acuity, etc.), and communication platforms (Slack, Microsoft Teams, etc.).'
    },
    {
      category: 'integrations',
      question: 'What if my business uses uncommon or custom software?',
      answer: 'We specialize in custom integrations! Our development team can create connections with virtually any software that has an API or data export capability. Custom integration work is available as an add-on service, and we\'ll provide a detailed scope and timeline during consultation.'
    },
    {
      category: 'support',
      question: 'What kind of ongoing support do you provide?',
      answer: 'All packages include email support with responses within 4 hours during business hours. Professional and Enterprise packages include chat support, and Enterprise includes dedicated account management with phone support. We also provide monthly optimization reviews and performance reports.'
    },
    {
      category: 'support',
      question: 'How do you handle AI training and improvements?',
      answer: 'Our AI systems continuously learn from interactions and improve over time. We provide monthly performance reports and optimization suggestions. For custom training or significant changes to your business processes, we offer additional training sessions as needed. The AI is updated automatically with improved capabilities.'
    },
    {
      category: 'support',
      question: 'What happens if something goes wrong or breaks?',
      answer: 'We maintain 99.9% uptime with redundant systems and automatic failover. In the rare event of an issue, our monitoring systems alert us immediately, and we typically resolve problems within 30 minutes. Enterprise clients have direct phone support for urgent issues. We also maintain full backups and can restore services quickly if needed.'
    },
    {
      category: 'timeline',
      question: 'How quickly can we see results after implementation?',
      answer: 'Most clients see immediate improvements in response times and customer satisfaction within the first week of going live. Measurable ROI typically becomes evident within 4-6 weeks as the AI learns your customer patterns and optimizes performance. Full optimization usually occurs within 2-3 months.'
    },
    {
      category: 'timeline',
      question: 'What is the implementation process timeline?',
      answer: 'Week 1: Consultation and planning. Week 2: AI training and initial setup. Week 3: Integration and testing. Week 4: Team training and launch. Complex projects may extend to 6-8 weeks. We provide weekly progress updates throughout the process and maintain flexibility for your business needs.'
    },
    {
      category: 'setup',
      question: 'Can the AI handle multiple languages?',
      answer: 'Yes! Our AI systems support over 50 languages and can automatically detect the customer\'s preferred language. Multi-language support is available on Professional and Enterprise packages. The AI maintains the same quality and personality across all supported languages.'
    },
    {
      category: 'integrations',
      question: 'How secure is my business and customer data?',
      answer: 'We use bank-level encryption for all data transmission and storage. We\'re SOC 2 Type II compliant and follow GDPR and CCPA privacy requirements. Customer data is never shared with third parties, and we can sign additional NDAs or security agreements as needed. All staff undergo regular security training.'
    },
    {
      category: 'support',
      question: 'Can I customize the AI\'s personality and responses?',
      answer: 'Absolutely! During setup, we work with you to define your AI\'s personality, tone, and brand voice. You can specify how formal or casual the interactions should be, key phrases to use or avoid, and specific company policies to follow. These can be updated anytime through your dashboard or by requesting changes through support.'
    },
    {
      category: 'pricing',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, ACH bank transfers, and wire transfers for larger accounts. Enterprise clients can pay by check or invoice with NET 30 terms. All payments are processed securely through Stripe, and we can provide detailed invoices for accounting purposes.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="tech-heading text-4xl md:text-6xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Find answers to common questions about our AI automation services, implementation process, and ongoing support.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <category.icon className="h-4 w-4 mr-2" />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchTerm && (
            <div className="mb-8 text-center">
              <p className="text-gray-300">
                Found <span className="text-blue-400 font-semibold">{filteredFAQs.length}</span> results for "{searchTerm}"
              </p>
            </div>
          )}

          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-800/30 rounded-xl border border-gray-700 hover:border-gray-600 transition-all duration-300"
              >
                <button
                  onClick={() => toggleExpanded(index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset rounded-xl"
                >
                  <h3 className="text-lg font-semibold text-white pr-8">
                    {faq.question}
                  </h3>
                  {expandedItems.includes(index) ? (
                    <ChevronUp className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {expandedItems.includes(index) && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-700 pt-6">
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <Search className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No questions found</h3>
              <p className="text-gray-500">
                Try adjusting your search terms or browse all categories
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Can't find what you're looking for? Our team is here to help with personalized answers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300 glow-blue"
            >
              Contact Support
            </a>
            <a
              href="mailto:hello@aiautoflow.com"
              className="px-8 py-4 bg-transparent border-2 border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500/10 transition-all duration-300"
            >
              Email Us Directly
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;