import React, { useState, useEffect } from 'react';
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

const HeroSection = () => {
  const [figmaUrl, setFigmaUrl] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const handleConvert = () => {
    if (!figmaUrl.trim()) return;
    // TODO: connect API endpoint
    console.log('Converting Figma URL:', figmaUrl);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center py-10vh px-5vw overflow-hidden">
      <div className="absolute inset-0 bg-[#050506] z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#5E6AD2]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#7C3AED]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className={`transition-all duration-800 ${isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-tight">
            Turn Figma Designs into
            <span className="block text-[#5E6AD2]">Production Code</span>
          </h1>
        </div>
        <div className={`transition-all duration-800 delay-200 ${isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Transform your Figma designs into clean, production-ready React, Go, and MySQL code in seconds. 
            No manual coding required.
          </p>
        </div>
        <div className={`transition-all duration-800 delay-400 ${isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-2xl mx-auto border border-white/20">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="url"
                value={figmaUrl}
                onChange={(e) => setFigmaUrl(e.target.value)}
                placeholder="Paste your Figma URL here..."
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-6 py-4 text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors"
              />
              <button
                onClick={handleConvert}
                className="bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 active:scale-95 flex items-center gap-2"
              >
                <Icon name="Code" className="w-5 h-5" />
                Convert Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: "React",
      title: "React Components",
      description: "Generate clean, modern React components with hooks and state management",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Code2",
      title: "Go Backend",
      description: "Auto-generate Go server code with RESTful APIs and database connections",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop&auto=format"
    },
    {
      icon: "Database",
      title: "MySQL Schema",
      description: "Create optimized MySQL database schemas and queries automatically",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format"
    }
  ];

  return (
    <section className="py-10vh px-5vw bg-[#050506]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Everything You Need
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Get production-ready code for your entire stack, not just the frontend
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-[#5E6AD2]/50 transition-all duration-300 hover:scale-105">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#5E6AD2]/20 rounded-2xl flex items-center justify-center">
                    <Icon name={feature.icon} className="w-8 h-8 text-[#5E6AD2]" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/80 mb-6">{feature.description}</p>
                <div className="aspect-video rounded-lg overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image';
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorksSection = () => {
  const steps = [
    {
      step: 1,
      title: "Paste Figma URL",
      description: "Copy your Figma design URL and paste it into our converter",
      icon: "Link"
    },
    {
      step: 2,
      title: "Select Tech Stack",
      description: "Choose React, Go, MySQL or all three for full-stack generation",
      icon: "Settings"
    },
    {
      step: 3,
      title: "Get Code",
      description: "Download production-ready code in seconds, ready to deploy",
      icon: "Download"
    }
  ];

  return (
    <section className="py-10vh px-5vw bg-gradient-to-b from-[#050506] to-[#0a0a0b]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Convert your designs to code in three simple steps
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="mb-8">
                <div className="w-20 h-20 bg-[#5E6AD2] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">{step.step}</span>
                </div>
                <Icon name={step.icon} className="w-8 h-8 text-[#5E6AD2] mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-white/80">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  
  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$9',
      period: 'month',
      features: ['10 conversions/month', 'React only', 'Basic support', 'Export to ZIP'],
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$29',
      period: 'month',
      features: ['Unlimited conversions', 'Full stack (React + Go + MySQL)', 'Priority support', 'GitHub integration', 'Custom templates'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: '$99',
      period: 'month',
      features: ['Everything in Pro', 'Team collaboration', 'Custom branding', 'API access', 'Dedicated support'],
      popular: false
    }
  ];

  return (
    <section className="py-10vh px-5vw bg-[#050506]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Simple Pricing
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Choose the plan that fits your needs. Start free, upgrade anytime.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white/5 backdrop-blur-lg rounded-2xl p-8 border transition-all duration-300 ${
                plan.popular 
                  ? 'border-[#5E6AD2] scale-105 shadow-2xl shadow-[#5E6AD2]/20' 
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="bg-[#5E6AD2] text-white px-4 py-1 rounded-full text-sm font-semibold mb-6 inline-block">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-white/60">/{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-white/80">
                    <Icon name="Check" className="w-5 h-5 text-[#5E6AD2]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setSelectedPlan(plan.id)}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-10vh px-5vw bg-gradient-to-b from-[#050506] to-[#0a0a0b]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Ready to Transform Your Designs?
        </h2>
        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
          Join thousands of developers who are already saving hours of coding time.
          Start converting your Figma designs today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/signup"
            className="bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 active:scale-95 inline-flex items-center justify-center gap-2"
          >
            <Icon name="Rocket" className="w-5 h-5" />
            Start Free Trial
          </Link>
          <button className="border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 active:scale-95 inline-flex items-center justify-center gap-2">
            <Icon name="Play" className="w-5 h-5" />
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050506]">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}