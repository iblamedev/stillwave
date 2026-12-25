import React, { useState } from 'react';
import type { AlbumRelease } from '../types/music';
import { DynamicNavDock } from './DynamicNavDock';
import { Mic } from 'lucide-react';

interface SpatialMainWindowProps {
  releases: AlbumRelease[];
  onSelectRelease: (release: AlbumRelease) => void;
  onImportClick: () => void;
  onOpenEqualizer: () => void;
}

const GENRE_FOLDERS = [
  'All',
  'Alternative',
  'Blues',
  'Electronic',
  'Folk',
  'Funk',
  'Hip-Hop',
  'Indie',
  'Jazz',
  'Pop',
];

export const SpatialMainWindow: React.FC<SpatialMainWindowProps> = ({
  releases,
  onSelectRelease,
  onImportClick,
  onOpenEqualizer,
}) => {
  const [selectedFolder, setSelectedFolder] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredReleases = releases.filter((rel) => {
    const matches =
      rel.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rel.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rel.label.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFolder === 'All') return matches;
    return matches;
  });

  const focusSearchInput = () => {
    const input = document.getElementById('vision-search-input');
    input?.focus();
  };

  return (
    <div className="relative flex items-center justify-center w-full max-w-5xl mx-auto px-4 select-none">
      {/* Expandable Dynamic Nav Dock (Left Center, expands on hover) */}
      <DynamicNavDock
        onHomeClick={() => setSelectedFolder('All')}
        onSearchClick={focusSearchInput}
        onImportClick={onImportClick}
        onEqualizerClick={onOpenEqualizer}
      />

      {/* Main Vision Pro Frosted Glass Window */}
      <div className="relative w-full rounded-[38px] sm:rounded-[44px] spatial-window p-6 sm:p-9 text-white flex flex-col md:flex-row gap-6 sm:gap-8 max-h-[75vh] min-h-[540px] overflow-hidden">
        {/* Top Window Drag Header (Draggable on Arch Linux / Windows) */}
        <div className="absolute top-0 left-0 right-0 h-9 window-drag-region cursor-move z-20" />

        {/* Left Column: Folders & Search */}
        <div className="w-full md:w-52 flex-shrink-0 flex flex-col space-y-3.5 window-no-drag z-20">
          <h2 className="text-base font-bold tracking-tight text-white/95 px-1">
            Folders
          </h2>

          {/* Search Box with Microphone Pill */}
          <div className="relative">
            <Mic className="w-4 h-4 text-white/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="vision-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your collection"
              className="w-full bg-white/10 hover:bg-white/15 focus:bg-white/20 text-white placeholder-white/40 text-xs font-medium pl-9 pr-3 py-2 rounded-xl border border-white/10 outline-none transition-colors"
            />
          </div>

          {/* Folder Genre List */}
          <div className="flex md:flex-col flex-wrap gap-0.5 overflow-y-auto max-h-[350px] pr-1">
            {GENRE_FOLDERS.map((folder) => {
              const isSelected = selectedFolder === folder;
              return (
                <button
                  key={folder}
                  onClick={() => setSelectedFolder(folder)}
                  className={`text-left px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-white/25 text-white shadow-sm font-bold'
                      : 'text-white/55 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {folder}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Main Column: Releases Grid */}
        <div className="flex-1 flex flex-col min-h-0 min-w-0 window-no-drag z-20">
          <div className="flex items-center justify-between pb-2 mb-1">
            <h2 className="text-base font-bold tracking-tight text-white/95">
              Releases
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-white/50 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Stillwave Spatial Audio</span>
            </div>
          </div>

          {/* Releases 2-Column Grid */}
          <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-1 lg:grid-cols-2 gap-3.5 pb-8">
            {filteredReleases.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectRelease(rel)}
                className="group flex items-start gap-3.5 p-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/5 hover:border-white/20 cursor-pointer transition-all duration-200 desktop-hover-glow"
              >
                {/* Album Artwork / Vinyl Center Label */}
                <div
                  className={`relative w-24 h-24 sm:w-26 sm:h-26 flex-shrink-0 overflow-hidden shadow-lg border border-white/10 ${
                    rel.isVinylCircle ? 'rounded-full p-1 bg-black/50' : 'rounded-2xl'
                  }`}
                >
                  <img
                    src={rel.coverUrl}
                    alt={rel.title}
                    className={`w-full h-full object-cover transition-transform group-hover:scale-105 ${
                      rel.isVinylCircle ? 'rounded-full' : ''
                    }`}
                  />
                  {rel.isVinylCircle && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-4 h-4 rounded-full bg-[#18191e] border border-white/40 shadow-inner" />
                    </div>
                  )}
                </div>

                {/* Release Typography and Metadata */}
                <div className="min-w-0 flex-1 space-y-0.5 pt-0.5">
                  <h3 className="text-xs sm:text-sm font-bold text-white tracking-tight truncate group-hover:text-rose-300 transition-colors">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-white/75 font-semibold truncate">
                    {rel.artist}
                  </p>
                  <p className="text-[11px] text-white/45 truncate">
                    {rel.edition}
                  </p>
                  <p className="text-[11px] text-white/45 truncate font-mono">
                    {rel.label}
                  </p>
                  <p className="text-[10px] text-white/35 font-mono">
                    {rel.year} • {rel.catalogNumber}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* visionOS Window Grab Bar Pill */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-white/35 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};
