import React from 'react';

const NavItem = ({ icon: Icon, label, tabKey, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-3 w-full p-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105' 
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
    }`}
  >
    <Icon size={20} />
    <span className={`font-medium ${active ? 'text-white' : ''}`}>{label}</span>
    {active && <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>}
  </button>
);

export default NavItem;