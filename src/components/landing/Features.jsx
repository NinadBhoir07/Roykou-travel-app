import React from 'react';
import { MessageCircle, Map, Calendar, Hotel, Award, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: MessageCircle,
      title: "AI Travel Buddy",
      description: "Chat with our intelligent AI assistant to get personalized travel recommendations and instant answers to all your travel questions.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Calendar,
      title: "Smart Itineraries",
      description: "Get perfectly planned day-by-day itineraries that optimize your time and match your interests and budget.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Hotel,
      title: "Best Hotel Deals",
      description: "Find and compare the best hotels with exclusive deals and real-time pricing from thousands of properties worldwide.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Map,
      title: "Interactive Maps",
      description: "Explore destinations with our interactive maps featuring attractions, restaurants, and hidden gems with reviews and ratings.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Zap,
      title: "Real-time Updates",
      description: "Get live updates on flight status, weather conditions, and local events to stay informed throughout your journey.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Award,
      title: "Expert Recommendations",
      description: "Access curated recommendations from travel experts and local insiders for authentic and unforgettable experiences.",
      color: "from-indigo-500 to-purple-500"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need for
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Perfect Travel
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI-powered platform combines cutting-edge technology with travel expertise 
            to make planning your next adventure effortless and exciting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="text-white" size={28} />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats section */}
        <div className="mt-24 bg-white rounded-3xl p-12 shadow-xl border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2 group-hover:scale-110 transition-transform">
                50K+
              </div>
              <p className="text-gray-600 font-medium">Happy Travelers</p>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-2 group-hover:scale-110 transition-transform">
                195+
              </div>
              <p className="text-gray-600 font-medium">Countries Covered</p>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2 group-hover:scale-110 transition-transform">
                1M+
              </div>
              <p className="text-gray-600 font-medium">Itineraries Created</p>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 mb-2 group-hover:scale-110 transition-transform">
                4.9★
              </div>
              <p className="text-gray-600 font-medium">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;