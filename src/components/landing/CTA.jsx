import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const CTA = ({ navigateTo }) => {
  const benefits = [
    "Free to get started",
    "No credit card required",
    "AI-powered recommendations",
    "24/7 travel support"
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="max-w-4xl mx-auto text-center px-6 lg:px-8 relative z-10">
        <div className="mb-8">
          <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
            ✨ Start Your Journey Today
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
          Ready to Plan Your
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            {' '}Dream Trip?
          </span>
        </h2>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Join thousands of travelers who trust TravelAI to create unforgettable journeys. 
          Start planning your perfect adventure in minutes, not hours.
        </p>

        {/* Benefits grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center justify-center space-x-2 text-gray-300">
              <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
              <span className="text-sm font-medium">{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={() => navigateTo('dashboard')}
            className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center space-x-3 shadow-2xl"
          >
            <span>Get Started Free</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          
          <button className="text-gray-300 hover:text-white font-semibold text-lg transition-colors border-b border-gray-300 hover:border-white pb-1">
            View Pricing Plans
          </button>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-12 text-gray-400 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Trusted by 50K+ travelers</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>4.9/5 average rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-400">✓</span>
              <span>Available in 195+ countries</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;