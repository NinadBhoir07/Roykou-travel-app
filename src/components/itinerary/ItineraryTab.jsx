import React from 'react';
import { Calendar, Clock, MapPin, Star, Plus } from 'lucide-react';
import { mockItinerary } from '../../data/mockItinerary';

const ItineraryTab = () => {
  const getActivityTypeColor = (type) => {
    const colors = {
      attraction: 'bg-blue-100 text-blue-700 border-blue-200',
      dining: 'bg-green-100 text-green-700 border-green-200',
      activity: 'bg-purple-100 text-purple-700 border-purple-200',
      shopping: 'bg-pink-100 text-pink-700 border-pink-200',
      entertainment: 'bg-yellow-100 text-yellow-700 border-yellow-200'
    };
    return colors[type] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
              <Calendar className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Your Itinerary
              </h2>
              <p className="text-gray-600">{mockItinerary.destination} • {mockItinerary.dates}</p>
            </div>
          </div>
          
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg flex items-center space-x-2">
            <Plus size={20} />
            <span>Add Activity</span>
          </button>
        </div>
      </div>
      
      <div className="p-6 overflow-y-auto max-h-full">
        <div className="max-w-4xl mx-auto space-y-8">
          {mockItinerary.days.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{day.day}</h3>
                    <p className="text-blue-100">{day.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-blue-100">{day.activities.length} activities planned</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {day.activities.map((activity, activityIndex) => (
                    <div key={activityIndex} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                      <div className="flex-shrink-0 w-16 text-center">
                        <div className="text-sm font-semibold text-gray-900">{activity.time}</div>
                        <div className="text-xs text-gray-500">{activity.duration}</div>
                      </div>
                      
                      <div className="h-full w-px bg-gradient-to-b from-blue-400 to-purple-600 mx-2"></div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {activity.title}
                          </h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getActivityTypeColor(activity.type)}`}>
                            {activity.type}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-gray-600 mb-2">
                          <MapPin size={14} />
                          <span className="text-sm">{activity.location}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Clock size={14} />
                          <span className="text-sm">Duration: {activity.duration}</span>
                        </div>
                      </div>
                      
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-blue-600">
                        <Star size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          
          {/* Add day button */}
          <div className="bg-white rounded-2xl shadow-lg border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
            <button className="w-full p-8 text-center text-gray-500 hover:text-blue-600 transition-colors">
              <Plus size={32} className="mx-auto mb-2" />
              <p className="font-semibold">Add Another Day</p>
              <p className="text-sm">Plan more activities for your trip</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryTab;