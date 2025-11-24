import React from 'react';
import { useStore } from './store';
import { TopBar } from './components/TopBar';
import { Navigation } from './components/Navigation';
import { SettingsDrawer } from './components/SettingsDrawer';
import { ChatBot } from './components/ChatBot';

import { HomePage } from './pages/Home';
import { MapPage } from './pages/MapPage';
import { StatsPage } from './pages/Stats';
import { ServicesPage } from './pages/Services';
import { CheckoutPage } from './pages/Checkout';

const App: React.FC = () => {
  const { activeTab } = useStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'live':
        return <HomePage />;
      case 'map':
        return <MapPage />;
      case 'stats':
        return <StatsPage />;
      case 'services':
        return <ServicesPage />;
      case 'checkout':
        return <CheckoutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-dark text-white font-sans selection:bg-accent selection:text-primary overflow-hidden relative">
      <TopBar />
      
      <main className="h-[calc(100vh-64px)] overflow-y-auto no-scrollbar pb-20 scroll-smooth">
        {renderContent()}
      </main>

      <SettingsDrawer />
      <ChatBot />
      
      {activeTab !== 'checkout' && <Navigation />}
    </div>
  );
};

export default App;
