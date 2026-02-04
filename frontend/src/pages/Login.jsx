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

const SocialLoginButton = ({ provider, icon, onClick }) => {
  const providerColors = {
    google: 'bg-white/10 hover:bg-white/20 text-white',
    github: 'bg-white/10 hover:bg-white/20 text-white'
  };

  return (
    <button
      onClick={onClick}
      className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${providerColors[provider]}`}
    >
      <Icon name={icon} className="w-5 h-5" />
      Continue with {provider.charAt(0).toUpperCase() + provider.slice(1)}
    </button>
  );
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // TODO: connect API endpoint
      console.log('Login attempt:', { email, password });
      
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        // Simulate successful login
        console.log('Login successful');
      }, 2000);
    } catch (err) {
      setError('Invalid email or password');
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    // TODO: connect OAuth endpoints
    console.log(`Login with ${provider}`);
  };

  const handleForgotPassword = () => {
    // TODO: implement forgot password flow
    console.log('Forgot password clicked');
  };

  return (
    <div className="min-h-screen bg-[#050506]">
      <Header />
      <main className="flex items-center justify-center py-20 px-5vw">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-white/80">Sign in to your account to continue</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            {error && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-white text-sm font-medium mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icon name="Mail" className="h-5 w-5 text-white/40" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-white text-sm font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icon name="Lock" className="h-5 w-5 text-white/40" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/40 hover:text-white transition-colors"
                  >
                    <Icon name={showPassword ? "EyeOff" : "Eye"} className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm text-[#5E6AD2] hover:text-[#5E6AD2]/80 transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#5E6AD2] hover:bg-[#5E6AD2]/90 disabled:bg-[#5E6AD2]/50 text-white py-3 px-4 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-[#050506] text-white/60">Or continue with</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <SocialLoginButton
                  provider="google"
                  icon="Chrome"
                  onClick={() => handleSocialLogin('google')}
                />
                <SocialLoginButton
                  provider="github"
                  icon="Github"
                  onClick={() => handleSocialLogin('github')}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-white/60">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-[#5E6AD2] hover:text-[#5E6AD2]/80 font-medium transition-colors"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}