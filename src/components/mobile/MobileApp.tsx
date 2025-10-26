import { useState } from 'react';
import { MobileHome } from './MobileHome';
import { MobileOilTracker } from './MobileOilTracker';
import { MobileRecipes } from './MobileRecipes';
import { MobileChallenges } from './MobileChallenges';
import { MobileEducation } from './MobileEducation';
import { MobilePartners } from './MobilePartners';
import { MobileProfile } from './MobileProfile';
import { Home, ChefHat, Trophy, Store, User } from 'lucide-react';
import { motion } from 'motion/react';
import { HamburgerMenu } from './HamburgerMenu';

interface MobileAppProps {
  language: string;
}

export function MobileApp({ language }: MobileAppProps) {
  const [activeTab, setActiveTab] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'recipes', label: 'Recipes', icon: ChefHat },
    { id: 'challenges', label: 'Challenges', icon: Trophy },
    { id: 'partners', label: 'Partners', icon: Store },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <MobileHome language={language} onNavigate={setActiveTab} onMenuToggle={() => setMenuOpen(true)} />;
      case 'track':
        return <MobileOilTracker language={language} />;
      case 'recipes':
        return <MobileRecipes language={language} />;
      case 'challenges':
        return <MobileChallenges language={language} />;
      case 'education':
        return <MobileEducation language={language} />;
      case 'partners':
        return <MobilePartners language={language} />;
      case 'profile':
        return <MobileProfile language={language} onNavigate={setActiveTab} />;
      default:
        return <MobileHome language={language} onNavigate={setActiveTab} onMenuToggle={() => setMenuOpen(true)} />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative pb-20">
      {/* Hamburger Menu */}
      <HamburgerMenu 
        isOpen={menuOpen} 
        onClose={() => setMenuOpen(false)}
        onNavigate={(page) => {
          setMenuOpen(false);
          if (page === 'logout') {
            // Handle logout
            console.log('Logout clicked');
          }
        }}
      />

      {/* Content */}
      <div className="min-h-screen">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="grid grid-cols-5 gap-1 px-2 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center gap-1 py-2 px-1 rounded-xl transition-all"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-green-100 rounded-xl"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                <div className="relative z-10">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-400'}`} />
                </div>
                <span className={`text-xs relative z-10 ${isActive ? 'text-green-600' : 'text-gray-500'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
