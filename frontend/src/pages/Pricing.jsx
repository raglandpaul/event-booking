import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5vw py-4 flex items-center justify-between">
        <div className="text-white font-bold text-xl">FigmaToCode</div>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-white/80 hover:text-white transition-colors">Home</Link>
          <Link to="/login" className="text-white/80 hover:text-white transition-colors">Login</Link>
          <Link to="/dashboard" className="text-white/80 hover:text-white transition-colors">Dashboard</Link>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#050506] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-5vw text-center text-white/60">
        <p>© 2024 FigmaToCode. All rights reserved.</p>
      </div>
    </footer>
  );
};

const PricingCard = ({ plan, isPopular, onSelect }) => {
  return (
    <div className={`relative group ${isPopular ? 'scale-105' : ''}`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-[#5E6AD2] text-white px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </div>
        </div>
      )}
      <div className={`bg-white/5 backdrop-blur-lg rounded-2xl p-8 border transition-all duration-300 ${
        isPopular 
          ? 'border-[#5E6AD2] shadow-2xl shadow-[#5E6AD2]/20' 
          : 'border-white/10 hover:border-white/20'
      }`}>
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
          <div className="mb-4">
            <span className="text-4xl font-bold text-white">{plan.price}</span>
            <span className="text-white/60">/{plan.period}</span>
          </div>
          <p className="text-white/70">{plan.description}</p>
        </div>

        <ul className="space-y-4 mb-8">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Icon name="Check" className="w-5 h-5 text-[#5E6AD2] flex-shrink-0 mt-0.5" />
              <span className="text-white/80 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => onSelect(plan.id)}
          className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
            isPopular
              ? 'bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white'
              : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          {plan.buttonText}
        </button>
      </div>
    </div>
  );
};

const FeatureRow = ({ feature, plans }) => {
  return (
    <div className="grid grid-cols-4 gap-6 py-4 border-b border-white/10">
      <div className="text-white font-medium">{feature.name}</div>
      {plans.map((plan, index) => (
        <div key={index} className="text-center">
          {plan.features.includes(feature.id) ? (
            <Icon name="Check" className="w-5 h-5 text-green-500 mx-auto" />
          ) : (
            <Icon name="X" className="w-5 h-5 text-red-500 mx-auto" />
          )}
        </div>
      ))}
    </div>
  );
};

const FAQItem = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-lg border border-white/10 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/10 transition-colors"
      >
        <span className="text-white font-medium">{faq.question}</span>
        <Icon
          name={isOpen ? "ChevronUp" : "ChevronDown"}
          className="w-5 h-5 text-white/60 flex-shrink-0"
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-6">
          <p className="text-white/80">{faq.answer}</p>
        </div>
      )}
    </div>
  );
};

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [openFAQ, setOpenFAQ] = useState(0);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'month',
      description: 'Perfect for trying out our service',
      features: [
        '5 conversions per month',
        'React components only',
        'Basic code generation',
        'Community support',
        'Export to ZIP'
      ],
      buttonText: 'Get Started',
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$29',
      period: 'month',
      description: 'Best for individual developers',
      features: [
        'Unlimited conversions',
        'Full stack generation (React + Go + MySQL)',
        'Advanced code optimization',
        'Priority support',
        'GitHub integration',
        'Custom templates',
        'Code preview',
        'Export multiple formats'
      ],
      buttonText: 'Start Free Trial',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$99',
      period: 'month',
      description: 'For teams and organizations',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Custom branding',
        'API access',
        'Dedicated support',
        'Advanced analytics',
        'SSO integration',
        'Custom training',
        'SLA guarantee'
      ],
      buttonText: 'Contact Sales',
      popular: false
    }
  ];

  const features = [
    { id: 'conversions', name: 'Monthly Conversions' },
    { id: 'react', name: 'React Components' },
    { id: 'backend', name: 'Backend Generation' },
    { id: 'database', name: 'Database Schema' },
    { id: 'github', name: 'GitHub Integration' },
    { id: 'templates', name: 'Custom Templates' },
    { id: 'preview', name: 'Live Preview' },
    { id: 'support', name: 'Priority Support' },
    { id: 'api', name: 'API Access' },
    { id: 'analytics', name: 'Advanced Analytics' }
  ];

  const faqs = [
    {
      question: 'How many designs can I convert per month?',
      answer: 'The Free plan allows 5 conversions per month, Pro offers unlimited conversions, and Enterprise includes unlimited conversions with team collaboration features.'
    },
    {
      question: 'What file formats can I export?',
      answer: 'You can export your generated code as React components, Go backend files, MySQL schemas, CSS styles, or as a complete ZIP package with all files organized.'
    },
    {
      question: 'Does the code include comments and documentation?',
      answer: 'Yes, all generated code includes comprehensive comments, JSDoc documentation for React components, and README files with setup instructions.'
    },
    {
      question: 'Can I customize the generated code structure?',
      answer: 'Pro and Enterprise plans allow you to create custom templates and configure code generation settings to match your preferred architecture and coding standards.'
    },
    {
      question: 'Is there a limit to design complexity?',
      answer: 'All plans support complex designs with multiple pages and components. Enterprise plans include priority processing for very large projects.'
    },
    {
      question: 'What support options are available?',
      answer: 'Free users get community support, Pro users receive priority email support within 24 hours, and Enterprise customers get dedicated support with SLA guarantees.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050506]">
      <Header />
      <main>
        <section className="py-10vh px-5vw">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Choose the perfect plan for your needs. Start free, upgrade anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            {plans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                isPopular={plan.popular}
                onSelect={setSelectedPlan}
              />
            ))}
          </div>
        </section>

        <section className="py-10vh px-5vw bg-gradient-to-b from-[#050506] to-[#0a0a0b]">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
              Feature Comparison
            </h2>
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
              <div className="grid grid-cols-4 gap-6 mb-6">
                <div className="font-semibold text-white">Features</div>
                {plans.map((plan) => (
                  <div key={plan.id} className="text-center font-semibold text-white">
                    {plan.name}
                  </div>
                ))}
              </div>
              {features.map((feature) => (
                <FeatureRow key={feature.id} feature={feature} plans={plans} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-10vh px-5vw">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  faq={faq}
                  isOpen={openFAQ === index}
                  onToggle={() => setOpenFAQ(openFAQ === index ? -1 : index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-10vh px-5vw bg-gradient-to-b from-[#050506] to-[#0a0a0b]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join thousands of developers who are already saving hours of coding time.
              Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 active:scale-95 inline-flex items-center justify-center gap-2"
              >
                <Icon name="Rocket" className="w-5 h-5" />
                Start Free Trial
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 active:scale-95 inline-flex items-center justify-center gap-2"
              >
                <Icon name="MessageCircle" className="w-5 h-5" />
                Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}