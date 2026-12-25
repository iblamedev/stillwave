import React, { useState } from 'react';
import { Home, Search, FolderOpen, Sliders } from 'lucide-react';

interface DynamicNavDockProps {
  onHomeClick: () => void;
  onSearchClick: () => void;
  onImportClick: () => void;
  onEqualizerClick: () => void;
}

export const DynamicNavDock: React.FC<DynamicNavDockProps> = ({
  onHomeClick,
  onSearchClick,
  onImportClick,
  onEqualizerClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center select-none window-no-drag"
    >
      <div
        className={`relative rounded-full spatial-dock p-1.5 flex flex-col items-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isExpanded ? 'gap-3 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.85)]' : 'gap-0 p-1.5 shadow-xl'
        }`}
      >
        {/* Main Home Button (Always visible, shifts up gracefully when expanded) */}
        <button
          onClick={onHomeClick}
          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
            isExpanded
              ? 'bg-white/20 text-white shadow-md'
              : 'bg-white/35 text-white hover:bg-white/40 shadow-lg'
          }`}
          title="Home"
        >
          <Home className="w-5 h-5" />
        </button>

        {/* Expandable Secondary Buttons (Staggered slide & fade in/out) */}
        <div
          className={`flex flex-col items-center gap-2.5 overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isExpanded
              ? 'max-h-48 opacity-100 scale-100 pt-1 pointer-events-auto'
              : 'max-h-0 opacity-0 scale-75 pt-0 pointer-events-none'
          }`}
        >
          {/* Search Button */}
          <button
            onClick={onSearchClick}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all btn-vfx-scale"
            title="Search Collection"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Import Music Folder Button */}
          <button
            onClick={onImportClick}
            className="w-10 h-10 rounded-full flex items-center justify-center text-emerald-400 hover:text-emerald-300 hover:bg-white/20 transition-all btn-vfx-scale"
            title="Import Music Folder"
          >
            <FolderOpen className="w-4 h-4" />
          </button>

          {/* Equalizer Button */}
          <button
            onClick={onEqualizerClick}
            className="w-10 h-10 rounded-full flex items-center justify-center text-purple-400 hover:text-purple-300 hover:bg-white/20 transition-all btn-vfx-scale"
            title="Studio Equalizer"
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

