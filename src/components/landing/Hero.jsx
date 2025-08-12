import React from 'react';
import { ArrowRight, Play, Plane, Globe } from 'lucide-react';

const Hero = ({ navigateTo }) => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 lg:px-12">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Plane className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-white">RYOKOU</h1>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
          <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">Reviews</a>
          <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
          <button 
            onClick={() => navigateTo('dashboard')}
            className="bg-white text-blue-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Try Now
          </button>
        </div>
      </nav>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="mb-6">
          <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
            ✨ AI-Powered Travel Planning
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Your Perfect
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            {' '}Trip Awaits
          </span>
        </h1>
        
        <p className="text-xl text-gray-300 mb-12 max-w-2xl leading-relaxed">
          Let our AI travel companion create personalized itineraries, find the best hotels, 
          and discover hidden gems tailored just for you.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center space-x-2 shadow-2xl"
          >
            <span>Start Planning</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          
          <button className="group flex items-center space-x-3 text-white hover:text-gray-300 transition-colors">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-white/20 transition-colors">
              <Play size={20} className="ml-1" />
            </div>
            <span className="font-medium">Watch Demo</span>
          </button>
        </div>
        
        <div className="mt-20 flex items-center justify-center space-x-8 text-gray-400">
          <div className="flex items-center space-x-2">
            <Globe size={20} />
            <span>195+ Countries</span>
          </div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="flex items-center space-x-2">
            <span>⭐ 4.9/5 Rating</span>
          </div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="flex items-center space-x-2">
            <span>50K+ Happy Travelers</span>
          </div>
        </div>
      </div>

      {/* Floating cards animation */}
      <div className="absolute top-1/4 left-8 hidden lg:block animate-float">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-white shadow-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl"></div>
            <div>
              <p className="font-semibold">Paris, France</p>
              <p className="text-sm text-gray-300">5 days • €1,200</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-1/3 right-8 hidden lg:block animate-float-delayed">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 text-white shadow-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl"></div>
            <div>
              <p className="font-semibold">Tokyo, Japan</p>
              <p className="text-sm text-gray-300">7 days • €1,800</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;