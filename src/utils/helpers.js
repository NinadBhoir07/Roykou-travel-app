// Utility functions for the travel app

export const formatPrice = (price, currency = '€') => {
  return `${currency}${price}`;
};

export const formatRating = (rating) => {
  return rating.toFixed(1);
};

export const getActivityTypeColor = (type) => {
  const colors = {
    attraction: 'bg-blue-100 text-blue-700',
    dining: 'bg-green-100 text-green-700',
    activity: 'bg-purple-100 text-purple-700',
    shopping: 'bg-pink-100 text-pink-700',
    entertainment: 'bg-yellow-100 text-yellow-700'
  };
  return colors[type] || 'bg-gray-100 text-gray-700';
};

export const getLocationTypeColor = (type) => {
  const colors = {
    attraction: 'bg-blue-500',
    museum: 'bg-purple-500',
    hotel: 'bg-green-500',
    restaurant: 'bg-red-500'
  };
  return colors[type] || 'bg-gray-500';
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const calculateSavings = (originalPrice, currentPrice) => {
  return originalPrice - currentPrice;
};

export const formatDuration = (duration) => {
  // Convert duration string to a more readable format if needed
  return duration;
};