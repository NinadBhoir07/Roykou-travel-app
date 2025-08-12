import React from 'react';
import { MessageCircle, Map, Calendar, Hotel, X } from 'lucide-react';
import NavItem from './NavItem';

const Sidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) => {
  const navItems = [
    { icon: MessageCircle, label: 'AI Buddy', tabKey: 'chat' },
    { icon: Calendar, label: 'Itinerary', tabKey: 'itinerary' },
    { icon: Map, label: 'Maps', tabKey: 'map' },
    { icon: Hotel, label: 'Hotels', tabKey: 'hotels' }
  ];

  return (
    <>
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      <div className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">TravelAI</h1>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>
        
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <NavItem
              key={item.tabKey}
              icon={item.icon}
              label={item.label}
              tabKey={item.tabKey}
              active={activeTab === item.tabKey}
              onClick={() => {
                setActiveTab(item.tabKey);
                setSidebarOpen(false);
              }}
            />
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;