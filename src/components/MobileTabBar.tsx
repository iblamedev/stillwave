import React from 'react';
import type { ViewMode } from '../types/music';
import { Compass, Music2, Heart, Sliders } from 'lucide-react';

interface MobileTabBarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenEqualizer: () => void;
}

export const MobileTabBar: React.FC<MobileTabBarProps> = ({
  currentView,
  onSelectView,
  onOpenEqualizer,
}) => {
  const tabs = [
    { id: 'home' as ViewMode, label: 'Home', icon: Compass },
    { id: 'tracks' as ViewMode, label: 'Songs', icon: Music2 },
    { id: 'favorites' as ViewMode, label: 'Favorites', icon: Heart },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#08080c]/95 backdrop-blur-2xl border-t border-white/10 px-4 py-2 flex items-center justify-around select-none">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onSelectView(tab.id)}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
              isActive ? 'text-rose-500' : 'text-white/40 active:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{tab.label}</span>
          </button>
        );
      })}

      <button
        onClick={onOpenEqualizer}
        className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-white/40 active:text-white transition-colors"
      >
        <Sliders className="w-5 h-5 text-purple-400" />
        <span className="text-[10px] font-semibold">Equalizer</span>
      </button>
    </nav>
  );
};

