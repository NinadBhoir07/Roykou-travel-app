import React, { useState } from 'react';
import { Search, Filter, Star, Clock, Navigation } from 'lucide-react';
import { mockLocations } from '../../data/mockLocations';

const MapTab = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const locations = mockLocations;

  const getLocationColor = (type) => {
    const colors = {
      attraction: 'bg-blue-500',
      museum: 'bg-purple-500',
      hotel: 'bg-green-500',
      restaurant: 'bg-red-500'
    };
    return colors[type] || 'bg-gray-500';
  };

  return (
    <div className="flex h-full bg-white">
      <div className="w-80 border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Explore Paris</h2>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search places..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <button className="flex items-center space-x-2 w-full px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter size={16} />
            <span>Filter locations</span>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Nearby Places</h3>
          <div className="space-y-3">
            {locations.map((location) => (
              <button
                key={location.id}
                onClick={() => setSelectedLocation(location)}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  selectedLocation?.id === location.id
                    ? 'bg-blue-50 border-2 border-blue-200'
                    : 'bg-white border border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-3 h-3 rounded-full mt-1 ${getLocationColor(location.type)}`}></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-800 truncate">{location.name}</h4>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star size={12} className="text-yellow-500 fill-current" />
                      <span className="text-xs text-gray-600">{location.rating}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{location.price}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex-1 relative">
        <div className="h-full bg-gradient-to-br from-blue-100 to-green-100 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="h-full w-full" style={{
              backgroundImage: `
                linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}></div>
          </div>
          
          {locations.map((location, idx) => (
            <div
              key={location.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: `${20 + idx * 15}%`,
                top: `${30 + idx * 10}%`
              }}
              onClick={() => setSelectedLocation(location)}
            >
              <div className={`w-4 h-4 rounded-full ${getLocationColor(location.type)} border-2 border-white shadow-lg hover:scale-110 transition-transform`}>
              </div>
              {selectedLocation?.id === location.id && (
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-3 min-w-48 z-10">
                  <h4 className="font-semibold text-gray-800">{location.name}</h4>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star size={12} className="text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600">{location.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1 mt-2 text-xs text-gray-500">
                    <Clock size={12} />
                    <span>{location.hours}</span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-blue-600">{location.price}</div>
                </div>
              )}
            </div>
          ))}
          
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2">
            <button className="block p-2 hover:bg-gray-100 rounded">
              <Navigation size={20} className="text-gray-600" />
            </button>
          </div>
          
          <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg">
            <button className="block p-3 hover:bg-gray-100 border-b border-gray-200 text-lg font-semibold text-gray-600">+</button>
            <button className="block p-3 hover:bg-gray-100 text-lg font-semibold text-gray-600">−</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapTab;