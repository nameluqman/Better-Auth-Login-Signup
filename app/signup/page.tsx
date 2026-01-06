'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const router = useRouter();

  useState(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    // Validate password length
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Account created successfully! Redirecting...');
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        setTimeout(() => {
          router.push('/');
        }, 1500);
      } else {
        setError(data.error || 'Signup failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large Floating Bubbles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`bubble-${i}`}
            className="absolute animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${20 + Math.random() * 15}s`
            }}
          >
            <div 
              className={`rounded-full bg-gradient-to-r from-purple-400/20 to-cyan-400/20 backdrop-blur-sm border border-white/10 ${
                i % 4 === 0 ? 'w-16 h-16' : 
                i % 4 === 1 ? 'w-12 h-12' : 
                i % 4 === 2 ? 'w-8 h-8' : 
                'w-6 h-6'
              }`}
            ></div>
          </div>
        ))}
        
        {/* Small Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          >
            <div className={`bg-white/10 rounded-full ${
              i % 3 === 0 ? 'w-1 h-1' : 
              i % 3 === 1 ? 'w-1.5 h-1.5' : 
              'w-0.5 h-0.5'
            }`}></div>
          </div>
        ))}

        {/* Mouse-following Gradient */}
        <div 
          className="absolute w-60 h-60 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none transition-all duration-1000 ease-out"
          style={{
            left: `${mousePosition.x - 120}px`,
            top: `${mousePosition.y - 120}px`,
          }}
        ></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-4 sm:mb-6">
          <a 
            href="/"
            className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl mb-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <span className="text-white text-sm sm:text-lg font-bold">A</span>
          </a>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
            Create Account
          </h2>
          <p className="text-white/80 text-xs sm:text-sm">
            Join us and start your secure journey
          </p>
        </div>
        
        {/* Signup Form */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-6 border border-white/20 shadow-2xl">
          <form className="space-y-3 sm:space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-white/80 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
                    <span className="text-white/60 text-xs sm:text-sm">👤</span>
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="appearance-none block w-full pl-7 sm:pl-10 pr-2 sm:pr-3 py-2 bg-white/10 border border-white/20 placeholder-white/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 text-xs sm:text-sm"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-white/80 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
                    <span className="text-white/60 text-xs sm:text-sm">✉️</span>
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="appearance-none block w-full pl-7 sm:pl-10 pr-2 sm:pr-3 py-2 bg-white/10 border border-white/20 placeholder-white/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 text-xs sm:text-sm"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="password" className="block text-xs sm:text-sm font-medium text-white/80 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="appearance-none block w-full pl-7 sm:pl-10 pr-2 sm:pr-3 py-2 bg-white/10 border border-white/20 placeholder-white/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 text-xs sm:text-sm"
                    placeholder="Create a password (min 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="confirmPassword" className="block text-xs sm:text-sm font-medium text-white/80 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 012 12m-7.484-7.484l2.829 2.829a4 4 0 018.976 0l3.414-3.414a4 4 0 00-5.656-5.656l-3.414 3.414a4 4 0 00-5.656 5.656l3.414 3.414a4 4 0 005.656 0l3.414-3.414a4 4 0 00-5.656-5.656l-3.414 3.414a4 4 0 00-5.656 5.656z" />
                    </svg>
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    className="appearance-none block w-full pl-7 sm:pl-10 pr-2 sm:pr-3 py-2 bg-white/10 border border-white/20 placeholder-white/50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 text-xs sm:text-sm"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Error and Success Messages */}
            {error && (
              <div className="bg-red-500/20 border border-red-400/30 text-red-200 px-2 sm:px-3 py-2 rounded-lg text-xs backdrop-blur-sm">
                <div className="flex items-center space-x-1">
                  <span className="text-red-400 text-xs">⚠️</span>
                  <span className="text-xs">{error}</span>
                </div>
              </div>
            )}

            {success && (
              <div className="bg-green-500/20 border border-green-400/30 text-green-200 px-2 sm:px-3 py-2 rounded-lg text-xs backdrop-blur-sm">
                <div className="flex items-center space-x-1">
                  <span className="text-green-400 text-xs">✅</span>
                  <span className="text-xs">{success}</span>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-2 px-3 border border-transparent text-xs sm:text-sm font-semibold rounded-lg text-white bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 hover:scale-105"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span className="text-xs">Creating...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span>Create Account</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </div>
                )}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="mt-3 sm:mt-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/20"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-transparent text-white/60">or</span>
              </div>
            </div>
          </div>

          {/* Login Link */}
          <div className="mt-3 sm:mt-4 text-center">
            <p className="text-white/80 text-xs">
              Already have an account?{' '}
              <a
                href="/login"
                className="font-medium text-purple-300 hover:text-purple-200 transition-colors duration-200 hover:scale-105 inline-block"
              >
                Sign in here
              </a>
            </p>
          </div>
        </div>

        {/* Security Notice - Compact on mobile */}
        <div className="mt-3 sm:mt-4 text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-white/10">
            <div className="flex items-center justify-center space-x-1 sm:space-x-2">
              <span className="text-green-400 text-xs">🛡️</span>
              <span className="text-white/80 text-xs">Secure encryption</span>
            </div>
          </div>
        </div>

        {/* Floating Security Badge */}
        <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-green-500/20 backdrop-blur-sm rounded-full p-1.5 sm:p-2 border border-green-400/30 animate-pulse">
          <span className="text-green-400 text-xs sm:text-sm">🔐</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-15px) rotate(120deg); }
          66% { transform: translateY(8px) rotate(240deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-20px) translateX(15px); }
          50% { transform: translateY(15px) translateX(-10px); }
          75% { transform: translateY(-10px) translateX(20px); }
        }
        
        .animate-float {
          animation: float linear infinite;
        }
        
        .animate-float-slow {
          animation: float-slow ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
