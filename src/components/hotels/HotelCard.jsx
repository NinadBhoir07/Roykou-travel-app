import React from 'react';
import { Star, MapPin, Heart, Wifi, Car, Coffee, Users } from 'lucide-react';

const HotelCard = ({ hotel, favorites, toggleFavorite }) => {
  const getAmenityIcon = (amenity) => {
    const icons = {
      'Wifi': Wifi,
      'Car': Car,
      'Parking': Car,
      'Restaurant': Coffee,
      'Bar': Coffee,
      'Spa': Users,
      'Gym': Users,
      'Reception': Users
    };
    return icons[amenity] || Users;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <div className="h-48 bg-gradient-to-r from-blue-200 to-purple-200 flex items-center justify-center">
          <span className="text-gray-500 text-sm">Hotel Image</span>
        </div>
        <button
          onClick={() => toggleFavorite(hotel.id)}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
        >
          <Heart 
            size={16} 
            className={favorites.has(hotel.id) ? 'text-red-500 fill-current' : 'text-gray-400'} 
          />
        </button>
        {hotel.originalPrice > hotel.price && (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
            Save €{hotel.originalPrice - hotel.price}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-800 text-lg">{hotel.name}</h3>
          <div className="flex items-center space-x-1">
            <Star size={14} className="text-yellow-500 fill-current" />
            <span className="text-sm font-medium">{hotel.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-1 text-gray-600 mb-2">
          <MapPin size={14} />
          <span className="text-sm">{hotel.location}</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-3">{hotel.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities.slice(0, 4).map((amenity) => {
            const IconComponent = getAmenityIcon(amenity);
            return (
              <div key={amenity} className="flex items-center space-x-1 text-xs text-gray-500">
                <IconComponent size={12} />
                <span>{amenity}</span>
              </div>
            );
          })}
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            {hotel.originalPrice > hotel.price && (
              <span className="text-sm text-gray-400 line-through">€{hotel.originalPrice}</span>
            )}
            <div className="text-xl font-bold text-gray-800">€{hotel.price}</div>
            <div className="text-xs text-gray-500">per night</div>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;