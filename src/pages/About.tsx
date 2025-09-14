import React from 'react';
import { Link } from 'react-router-dom';
import { 
  User,
  Target,
  Lightbulb,
  Award,
  Users,
  ArrowRight,
  Zap,
  Brain,
  Rocket,
  Shield
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Brain,
      title: 'AI-First Approach',
      description: 'We believe AI should augment human capabilities, not replace them. Our solutions are designed to make businesses more efficient while maintaining the human touch.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'Lightweight Solutions',
      description: 'No bloated systems or unnecessary complexity. We build streamlined, efficient solutions that integrate seamlessly with your existing workflow.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Rocket,
      title: 'Growth-Focused',
      description: 'Every solution we create is designed with scalability in mind. As your business grows, our AI systems grow with you automatically.',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Shield,
      title: 'Security First',
      description: 'Enterprise-grade security and compliance standards ensure your data and customers are always protected with the highest level of security.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const team = [
    {
      name: 'Alex Chen',
      role: 'Founder & CEO',
      bio: 'Former AI researcher at Google with 10+ years in machine learning and business automation. Led AI initiatives that processed over 1 billion customer interactions.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Sarah Kim',
      role: 'Head of AI Development',
      bio: 'PhD in Computer Science, specializes in natural language processing and conversational AI. Previously built chatbot systems for Fortune 500 companies.',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Marcus Johnson',
      role: 'Integration Specialist',
      bio: 'Expert in CRM systems and business process automation. Helps businesses seamlessly integrate AI solutions with existing infrastructure.',
      image: 'https://images.pexels.com/photos/2182975/pexels-photo-2182975.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const milestones = [
    {
      year: '2019',
      title: 'Company Founded',
      description: 'Started with a vision to democratize AI for small and medium businesses'
    },
    {
      year: '2020',
      title: 'First AI Chatbot',
      description: 'Launched our flagship chatbot solution, processing 10,000+ conversations monthly'
    },
    {
      year: '2021',
      title: 'Phone AI Launch',
      description: 'Introduced AI phone receptionist, revolutionizing customer service automation'
    },
    {
      year: '2022',
      title: '500+ Clients',
      description: 'Reached milestone of 500 satisfied clients across diverse industries'
    },
    {
      year: '2023',
      title: 'Enterprise Solutions',
      description: 'Expanded to serve enterprise clients with custom AI automation packages'
    },
    {
      year: '2024',
      title: 'Global Expansion',
      description: 'Serving clients across 25 countries with localized AI solutions'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex items-center gap-12">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h1 className="tech-heading text-4xl md:text-6xl font-bold mb-6">
                Pioneering <span className="gradient-text">AI Automation</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                We're not just another tech company. We're innovators who believe in the transformative power of AI to create more efficient, profitable, and customer-centric businesses.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300"
              >
                Work With Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://images.pexels.com/photos/3184436/pexels-photo-3184436.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="AI Technology"
                className="rounded-xl shadow-2xl glow-blue"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex items-center gap-12">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <img
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Founder Alex Chen"
                className="rounded-xl shadow-2xl"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
                Our <span className="gradient-text">Founder's Vision</span>
              </h2>
              <div className="space-y-6 text-gray-300">
                <p>
                  "After spending a decade at Google working on AI systems that served billions of users, I realized that the most powerful AI technologies were only accessible to tech giants. Small and medium businesses were being left behind."
                </p>
                <p>
                  "I founded AI AutoFlow with a simple mission: democratize AI automation for every business, regardless of size or technical expertise. We believe every company deserves access to the same level of AI-powered efficiency that transforms operations and accelerates growth."
                </p>
                <p>
                  "Our approach is different. We don't just provide technology—we become your AI partner, understanding your unique challenges and crafting solutions that fit seamlessly into your existing workflow. The result is AI that feels natural, works reliably, and delivers measurable results from day one."
                </p>
              </div>
              <div className="mt-8 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
                <p className="text-white font-semibold mb-2">Alex Chen, Founder & CEO</p>
                <p className="text-gray-400 text-sm">Former AI Research Lead at Google, 10+ years in ML/AI</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Mission & Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're driven by core principles that shape every solution we create and every client relationship we build
            </p>
          </div>

          <div className="mb-16">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                To empower every business with intelligent AI automation that increases efficiency, reduces costs, and creates exceptional customer experiences—without the complexity traditionally associated with AI implementation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-gray-800/30 rounded-xl border border-gray-700 hover-glow transition-all duration-300"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${value.color} mb-6`}>
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              Meet Our <span className="gradient-text">Expert Team</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our team combines deep AI expertise with real-world business experience to deliver solutions that work
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-gray-800/30 rounded-xl p-8 border border-gray-700 hover-glow transition-all duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-2 border-blue-500/30"
                />
                <h3 className="text-xl font-semibold text-white text-center mb-2">{member.name}</h3>
                <p className="text-blue-400 text-center mb-4 font-medium">{member.role}</p>
                <p className="text-gray-400 text-center leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From startup to industry leader, here's how we've grown and evolved over the years
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-500 to-purple-500 h-full"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                      <div className="text-2xl font-bold gradient-text mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-white mb-3">{milestone.title}</h3>
                      <p className="text-gray-400">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative flex-shrink-0">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-black"></div>
                  </div>
                  <div className="lg:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Philosophy */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex items-center gap-12">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
                Our <span className="gradient-text">Technology Philosophy</span>
              </h2>
              <div className="space-y-6 text-gray-300">
                <p>
                  We believe technology should be invisible when it works perfectly. Our AI solutions are designed to integrate so seamlessly into your business processes that they feel like a natural extension of your team.
                </p>
                <p>
                  Rather than forcing you to adapt to our technology, we adapt our technology to fit your unique business needs. This human-centered approach to AI ensures maximum adoption and real-world impact.
                </p>
                <p>
                  Every solution we build is future-proof and scalable. As AI technology advances, your systems automatically benefit from improvements without requiring costly migrations or downtime.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                  <Award className="h-8 w-8 text-yellow-400 mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">99.9% Uptime</h3>
                  <p className="text-gray-400 text-sm">Reliable systems you can count on</p>
                </div>
                <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                  <Users className="h-8 w-8 text-blue-400 mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">500+ Clients</h3>
                  <p className="text-gray-400 text-sm">Trusted by businesses worldwide</p>
                </div>
                <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                  <Target className="h-8 w-8 text-green-400 mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">300% ROI</h3>
                  <p className="text-gray-400 text-sm">Average return on investment</p>
                </div>
                <div className="bg-gray-800/30 rounded-xl p-6 border border-gray-700">
                  <Lightbulb className="h-8 w-8 text-purple-400 mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">5+ Years</h3>
                  <p className="text-gray-400 text-sm">AI expertise and innovation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="tech-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join the hundreds of businesses already benefiting from our AI automation solutions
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
              View Our Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;