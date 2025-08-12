import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Digital Nomad",
      image: "SJ",
      rating: 5,
      text: "TravelAI completely transformed how I plan my trips! The AI recommendations were spot-on and saved me hours of research. My Paris itinerary was absolutely perfect!",
      location: "New York, USA"
    },
    {
      name: "Miguel Rodriguez",
      role: "Travel Photographer",
      image: "MR",
      rating: 5,
      text: "As someone who travels frequently for work, I need efficient planning. TravelAI's hotel recommendations and local insights have been invaluable. Highly recommend!",
      location: "Barcelona, Spain"
    },
    {
      name: "Priya Patel",
      role: "Family Traveler",
      image: "PP",
      rating: 5,
      text: "Planning a family vacation used to be stressful, but TravelAI made it so easy! The kid-friendly recommendations and detailed itineraries were exactly what we needed.",
      location: "Mumbai, India"
    },
    {
      name: "James Chen",
      role: "Business Executive",
      image: "JC",
      rating: 5,
      text: "The real-time updates and smart suggestions helped me navigate Tokyo seamlessly during my business trip. The AI truly understands what travelers need.",
      location: "Singapore"
    },
    {
      name: "Emma Wilson",
      role: "Solo Traveler",
      image: "EW",
      rating: 5,
      text: "Solo traveling can be daunting, but TravelAI gave me confidence with detailed guides and safety tips. My European adventure was unforgettable!",
      location: "London, UK"
    },
    {
      name: "David Kim",
      role: "Adventure Seeker",
      image: "DK",
      rating: 5,
      text: "From finding hidden gems to booking last-minute accommodations, TravelAI has been my perfect travel companion. It's like having a local guide everywhere!",
      location: "Seoul, South Korea"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Loved by
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Travelers Worldwide
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of happy travelers who have discovered their perfect trips with TravelAI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 relative group"
            >
              <Quote className="absolute top-6 right-6 text-blue-100 group-hover:text-blue-200 transition-colors" size={40} />
              
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-4">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  <p className="text-gray-500 text-xs">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-500 fill-current" size={16} />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 mb-8">Trusted by travelers from</p>
          <div className="flex flex-wrap justify-center items-center space-x-12 opacity-60">
            {['🇺🇸 USA', '🇬🇧 UK', '🇯🇵 Japan', '🇫🇷 France', '🇩🇪 Germany', '🇮🇳 India', '🇦🇺 Australia', '🇨🇦 Canada'].map((country, index) => (
              <span key={index} className="text-gray-600 font-medium text-lg mb-4">
                {country}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;