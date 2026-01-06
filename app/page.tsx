'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center overflow-hidden relative">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            >
              <div className={`w-2 h-2 bg-white/20 rounded-full ${i % 3 === 0 ? 'w-4 h-4' : i % 3 === 1 ? 'w-3 h-3' : 'w-2 h-2'}`}></div>
            </div>
          ))}
        </div>
        
        <div className="relative z-10 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-3xl mx-auto mb-6 animate-pulse shadow-2xl flex items-center justify-center">
            <span className="text-white text-3xl font-bold">A</span>
          </div>
          <div className="text-white text-2xl animate-pulse">Loading amazing experience...</div>
          <div className="flex justify-center mt-4 space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-white/40 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large Floating Bubbles */}
        {[...Array(15)].map((_, i) => (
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
                i % 4 === 0 ? 'w-32 h-32' : 
                i % 4 === 1 ? 'w-24 h-24' : 
                i % 4 === 2 ? 'w-16 h-16' : 
                'w-20 h-20'
              }`}
            ></div>
          </div>
        ))}
        
        {/* Small Floating Particles */}
        {[...Array(30)].map((_, i) => (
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
              i % 3 === 1 ? 'w-2 h-2' : 
              'w-1.5 h-1.5'
            }`}></div>
          </div>
        ))}

        {/* Mouse-following Gradient */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none transition-all duration-1000 ease-out"
          style={{
            left: `${mousePosition.x - 192}px`,
            top: `${mousePosition.y - 192}px`,
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-20 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">Auth App</h1>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              {user ? (
                <>
                  <div className="hidden sm:flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-sm font-semibold">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-white font-medium hidden sm:block">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500/20 hover:bg-red-500/30 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 backdrop-blur-sm border border-red-400/30 hover:scale-105"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="/login"
                    className="text-white/80 hover:text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 hover:bg-white/10 hover:scale-105"
                  >
                    Login
                  </a>
                  <a
                    href="/signup"
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 hover:scale-105"
                  >
                    Sign Up
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto py-8 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {user ? (
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-5xl font-bold text-white">
                  Welcome back, <span className="bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent">{user.name}</span>! 🎉
                </h2>
                <p className="text-lg sm:text-xl text-white/80">Your secure authentication journey continues</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto border border-white/20 shadow-2xl">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                    <span className="text-white text-2xl sm:text-3xl font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">Your Profile</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-blue-400 text-sm">👤</span>
                      </div>
                      <span className="text-sm font-medium text-white/60">Full Name</span>
                    </div>
                    <p className="text-white font-semibold text-sm sm:text-lg">{user.name}</p>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-green-400 text-sm">✉️</span>
                      </div>
                      <span className="text-sm font-medium text-white/60">Email Address</span>
                    </div>
                    <p className="text-white font-semibold text-sm sm:text-lg break-all">{user.email}</p>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 md:col-span-2 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <span className="text-purple-400 text-sm">📅</span>
                      </div>
                      <span className="text-sm font-medium text-white/60">Member Since</span>
                    </div>
                    <p className="text-white font-semibold text-sm sm:text-lg">
                      {new Date(user.createdAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
                
                <div className="mt-8 flex justify-center">
                  <div className="flex items-center space-x-2 text-green-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Account Active</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-4xl sm:text-6xl font-bold text-white">
                  Welcome to <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">Auth App</span>
                </h2>
                <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed px-4">
                  Experience the future of secure authentication. Built with cutting-edge technology, 
                  beautiful design, and your security in mind.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto mb-8 sm:mb-12 px-4">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <span className="text-white text-lg sm:text-xl">🔐</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Secure Authentication</h3>
                  <p className="text-white/70 text-xs sm:text-sm">Military-grade encryption keeps your data safe</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <span className="text-white text-lg sm:text-xl">⚡</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Lightning Fast</h3>
                  <p className="text-white/70 text-xs sm:text-sm">Optimized for speed and performance</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 sm:col-span-2 lg:col-span-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <span className="text-white text-lg sm:text-xl">🎨</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Beautiful Design</h3>
                  <p className="text-white/70 text-xs sm:text-sm">Modern UI that's a pleasure to use</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 px-4">
                <a
                  href="/signup"
                  className="group bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 hover:scale-105 flex items-center space-x-3 w-full sm:w-auto justify-center"
                >
                  <span>Get Started</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </a>
                <a
                  href="/login"
                  className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold transition-all duration-300 border border-white/30 hover:border-white/50 flex items-center space-x-3 w-full sm:w-auto justify-center hover:scale-105"
                >
                  <span>Sign In</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </a>
              </div>
              
              <div className="mt-12 sm:mt-16 text-center px-4">
                <p className="text-white/60 text-xs sm:text-sm">
                  Trusted by thousands of users worldwide • 100% Secure • Privacy First
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(120deg); }
          66% { transform: translateY(10px) rotate(240deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-30px) translateX(20px); }
          50% { transform: translateY(20px) translateX(-15px); }
          75% { transform: translateY(-15px) translateX(25px); }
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
