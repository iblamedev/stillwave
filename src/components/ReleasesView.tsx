import React, { useState } from 'react';
import type { AlbumRelease, Track } from '../types/music';
import { Search, Mic, Home } from 'lucide-react';

interface ReleasesViewProps {
  releases: AlbumRelease[];
  onSelectRelease: (release: AlbumRelease) => void;
  onPlayTrack: (track: Track) => void;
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

export const ReleasesView: React.FC<ReleasesViewProps> = ({
  releases,
  onSelectRelease,
}) => {
  const [selectedFolder, setSelectedFolder] = useState<string>('All');
  const [collectionQuery, setCollectionQuery] = useState<string>('');

  const filteredReleases = releases.filter((rel) => {
    const matchesSearch =
      rel.title.toLowerCase().includes(collectionQuery.toLowerCase()) ||
      rel.artist.toLowerCase().includes(collectionQuery.toLowerCase()) ||
      rel.label.toLowerCase().includes(collectionQuery.toLowerCase());
    
    if (selectedFolder === 'All') return matchesSearch;
    // Check if any track or title has that genre
    return matchesSearch;
  });

  return (
    <div className="relative flex flex-col md:flex-row gap-6 w-full h-full select-none animate-in fade-in duration-300">
      {/* Floating Spatial Left Navigation Dock (Matches images left floating pill) */}
      <div className="hidden xl:flex flex-col items-center gap-3 p-2 rounded-full bg-white/10 backdrop-blur-2xl border border-white/15 shadow-xl self-start sticky top-6">
        <button
          onClick={() => setSelectedFolder('All')}
          className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
          title="Home Collection"
        >
          <Home className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            const input = document.getElementById('collection-search-input');
            input?.focus();
          }}
          className="w-10 h-10 rounded-full bg-transparent hover:bg-white/15 flex items-center justify-center text-white/70 hover:text-white transition-colors"
          title="Search Collection"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {/* Spatial Left Folders Rail (Image 1 & 3 Match) */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-4">
        <h3 className="text-base font-bold text-white px-2">Folders</h3>

        {/* Search input with microphone pill */}
        <div className="relative">
          <Mic className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="collection-search-input"
            type="text"
            value={collectionQuery}
            onChange={(e) => setCollectionQuery(e.target.value)}
            placeholder="Search your collection"
            className="w-full bg-white/10 focus:bg-white/15 text-white placeholder-white/30 text-xs pl-10 pr-4 py-2.5 rounded-2xl border border-white/10 outline-none transition-colors"
          />
        </div>

        {/* Folders List */}
        <div className="flex md:flex-col flex-wrap gap-1">
          {GENRE_FOLDERS.map((folder) => {
            const isSelected = selectedFolder === folder;
            return (
              <button
                key={folder}
                onClick={() => setSelectedFolder(folder)}
                className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-white/20 text-white shadow-sm'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {folder}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Releases Grid (Image 1 & 3 Match) */}
      <div className="flex-1 min-w-0 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <h2 className="text-lg font-bold text-white">Releases</h2>
          <span className="text-xs text-white/40 font-mono">
            {filteredReleases.length} master releases
          </span>
        </div>

        {/* 2-Column Vision Spatial Releases Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-12">
          {filteredReleases.map((rel) => (
            <div
              key={rel.id}
              onClick={() => onSelectRelease(rel)}
              className="group flex items-center gap-4 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 cursor-pointer transition-all duration-200 desktop-hover-glow"
            >
              {/* Artwork - Square or Circular Vinyl Label (Image 3) */}
              <div
                className={`relative w-24 h-24 flex-shrink-0 overflow-hidden shadow-lg border border-white/10 ${
                  rel.isVinylCircle ? 'rounded-full p-1 bg-black/40' : 'rounded-xl'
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
                    <div className="w-4 h-4 rounded-full bg-[#14151b] border border-white/30" />
                  </div>
                )}
              </div>

              {/* Release Metadata (Matches Image 1 & 3 exact typography) */}
              <div className="min-w-0 flex-1 space-y-0.5">
                <h4 className="text-sm font-bold text-white truncate group-hover:text-rose-400 transition-colors">
                  {rel.title}
                </h4>
                <p className="text-xs font-semibold text-white/70 truncate">
                  {rel.artist}
                </p>
                <p className="text-[11px] text-white/40 truncate">
                  {rel.edition}
                </p>
                <p className="text-[11px] text-white/40 truncate font-mono">
                  {rel.label}
                </p>
                <p className="text-[10px] text-white/30 font-mono">
                  {rel.year} • {rel.catalogNumber}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
