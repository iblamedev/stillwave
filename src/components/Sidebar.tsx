import React from 'react';
import type { ViewMode, Playlist } from '../types/music';
import {
  Compass,
  Music2,
  Disc,
  Users,
  Heart,
  Sliders,
  Plus,
  Radio,
  Library,
  FolderOpen,
} from 'lucide-react';

interface SidebarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  playlists: Playlist[];
  onSelectPlaylist: (playlistId: string) => void;
  onCreatePlaylist: () => void;
  onOpenEqualizer: () => void;
  onImportClick: () => void;
  trackCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  playlists,
  onSelectPlaylist,
  onCreatePlaylist,
  onOpenEqualizer,
  onImportClick,
  trackCount,
}) => {
  const navItems = [
    { id: 'home' as ViewMode, label: 'Discover', icon: Compass },
    { id: 'releases' as ViewMode, label: 'Spatial Releases', icon: Disc, badge: 'Vision' },
    { id: 'tracks' as ViewMode, label: 'All Songs', icon: Music2, badge: trackCount },
    { id: 'albums' as ViewMode, label: 'Albums', icon: Disc },
    { id: 'artists' as ViewMode, label: 'Artists', icon: Users },
    { id: 'favorites' as ViewMode, label: 'Favorites', icon: Heart },
  ];

  return (
    <aside className="w-64 flex-shrink-0 hidden md:flex flex-col h-full bg-[#0a0a0f] border-r border-white/5 p-4 select-none">
      {/* Brand Header: Stillwave */}
      <div className="flex items-center gap-3 px-3 py-4 mb-2">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 via-purple-600 to-emerald-400 p-[2px] shadow-lg shadow-rose-500/20">
          <div className="w-full h-full bg-[#060608] rounded-[14px] flex items-center justify-center">
            <Radio className="w-5 h-5 text-rose-400" />
          </div>
        </div>
        <div>
          <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-white via-white/95 to-white/70 bg-clip-text text-transparent">
            Stillwave
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">
              Spatial Studio
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="space-y-1 mb-6">
        <p className="px-3 text-[10px] font-bold tracking-wider uppercase text-white/40 mb-2">
          Collection
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectView(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 desktop-hover-glow ${
                isActive
                  ? 'bg-gradient-to-r from-rose-500/20 to-purple-500/10 text-white border border-rose-500/30 shadow-md shadow-rose-500/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-rose-400' : 'text-white/50 group-hover:text-white'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                    item.badge === 'Vision'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 font-semibold'
                      : 'bg-white/10 text-white/60'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Quick Tools */}
      <div className="mb-6 space-y-2">
        <p className="px-3 text-[10px] font-bold tracking-wider uppercase text-white/40 mb-2">
          Studio Tools
        </p>
        <button
          onClick={onOpenEqualizer}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-white/70 hover:text-white hover:bg-white/5 transition-all desktop-hover-glow border border-transparent"
        >
          <Sliders className="w-4 h-4 text-purple-400" />
          <span>Studio Equalizer</span>
        </button>

        <button
          onClick={onImportClick}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-emerald-400 bg-emerald-400/10 hover:bg-emerald-400/15 border border-emerald-400/20 transition-all desktop-hover-glow"
        >
          <FolderOpen className="w-4 h-4" />
          <span>Import Music</span>
        </button>
      </div>

      {/* Playlists Section */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between px-3 mb-2">
          <div className="flex items-center gap-2">
            <Library className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[10px] font-bold tracking-wider uppercase text-white/40">
              Playlists
            </span>
          </div>
          <button
            onClick={onCreatePlaylist}
            className="p-1 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
            title="Create Playlist"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-1 pr-1">
          {playlists.map((pl) => (
            <button
              key={pl.id}
              onClick={() => onSelectPlaylist(pl.id)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all truncate text-left"
            >
              <span className="truncate">{pl.name}</span>
              <span className="text-[10px] text-white/30 font-mono ml-2">
                {pl.trackIds.length}
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
