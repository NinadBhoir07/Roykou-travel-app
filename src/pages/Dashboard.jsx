import React, { useState } from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import ChatTab from '../components/chat/ChatTab';
import ItineraryTab from '../components/itinerary/ItineraryTab';
import MapTab from '../components/map/MapTab';
import HotelsTab from '../components/hotels/HotelsTab';

const Dashboard = ({ navigateTo }) => {
  const [activeTab, setActiveTab] = useState('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'chat':
        return <ChatTab />;
      case 'itinerary':
        return <ItineraryTab />;
      case 'map':
        return <MapTab />;
      case 'hotels':
        return <HotelsTab />;
      default:
        return <ChatTab />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        navigateTo={navigateTo}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          setSidebarOpen={setSidebarOpen}
          navigateTo={navigateTo}
        />
        <main className="flex-1 overflow-hidden">
          {renderActiveTab()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;