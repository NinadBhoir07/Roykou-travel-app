import React from 'react';
import { Menu, Search, Bell, User, Home } from 'lucide-react';

const Header = ({ setSidebarOpen, navigateTo }) => (
  <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-gray-500 hover:text-gray-700 transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <div className="hidden md:flex relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search destinations, hotels..."
            className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80 transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigateTo('landing')}
          className="hidden md:flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          <Home size={20} />
          <span className="font-medium">Home</span>
        </button>
        
        <button className="text-gray-500 hover:text-gray-700 relative transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <span className="hidden md:block text-sm font-medium text-gray-700">John Doe</span>
        </div>
      </div>
    </div>
  </header>
);

export default Header;