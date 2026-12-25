import React from 'react';
import type { Track, ViewMode, Playlist, AlbumRelease } from '../types/music';
import { ReleasesView } from './ReleasesView';
import {
  Play,
  Pause,
  Heart,
  Clock3,
  Sparkles,
  FolderOpen,
  Music,
  Disc,
} from 'lucide-react';

interface MainContentProps {
  currentView: ViewMode;
  tracks: Track[];
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayTrack: (track: Track) => void;
  onTogglePlayPause: () => void;
  onToggleFavorite: (id: string) => void;
  onImportClick: () => void;
  playlists: Playlist[];
  selectedPlaylistId: string | null;
  releases: AlbumRelease[];
  onSelectRelease: (release: AlbumRelease) => void;
  onNavigateToReleases: () => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  currentView,
  tracks,
  currentTrack,
  isPlaying,
  onPlayTrack,
  onTogglePlayPause,
  onToggleFavorite,
  onImportClick,
  playlists,
  selectedPlaylistId,
  releases,
  onSelectRelease,
  onNavigateToReleases,
}) => {
  const formatTime = (sec: number) => {
    if (!isFinite(sec) || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  let displayedTracks = tracks;
  let viewTitle = 'All Songs';
  let viewSubtitle = `${tracks.length} tracks available offline`;

  if (currentView === 'favorites') {
    displayedTracks = tracks.filter((t) => t.isFavorite);
    viewTitle = 'Favorite Tracks';
    viewSubtitle = `${displayedTracks.length} liked songs`;
  } else if (currentView === 'playlist' && selectedPlaylistId) {
    const pl = playlists.find((p) => p.id === selectedPlaylistId);
    if (pl) {
      displayedTracks = tracks.filter((t) => pl.trackIds.includes(t.id));
      viewTitle = pl.name;
      viewSubtitle = pl.description || `${displayedTracks.length} songs in playlist`;
    }
  }

  const albumMap = tracks.reduce<Record<string, { album: string; artist: string; coverUrl?: string; count: number }>>((acc, t) => {
    if (!acc[t.album]) {
      acc[t.album] = { album: t.album, artist: t.artist, coverUrl: t.coverUrl, count: 0 };
    }
    acc[t.album].count++;
    return acc;
  }, {});
  const albums = Object.values(albumMap);

  const artistMap = tracks.reduce<Record<string, { artist: string; count: number; coverUrl?: string }>>((acc, t) => {
    if (!acc[t.artist]) {
      acc[t.artist] = { artist: t.artist, count: 0, coverUrl: t.coverUrl };
    }
    acc[t.artist].count++;
    return acc;
  }, {});
  const artists = Object.values(artistMap);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 pb-32 pt-6 select-none">
      {/* 0. SPATIAL VISIONOS RELEASES VIEW (Matches Image 1 & 3) */}
      {currentView === 'releases' && (
        <ReleasesView
          releases={releases}
          onSelectRelease={onSelectRelease}
          onPlayTrack={onPlayTrack}
        />
      )}

      {/* 1. HOME VIEW */}
      {currentView === 'home' && (
        <div className="space-y-10 animate-in fade-in duration-300">
          {/* Hero Spotlight: Stillwave Ambient Vision Banner */}
          <div className="relative rounded-3xl overflow-hidden glass-panel p-6 sm:p-10 border border-white/10 shadow-2xl">
            <div
              className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full blur-[100px] opacity-60 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #fa2d48 0%, #1ed760 100%)' }}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Stillwave Spatial Audio</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                  Stillwave, <br />
                  <span className="bg-gradient-to-r from-rose-500 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                    Pure Sound Immersion.
                  </span>
                </h1>
                <p className="text-sm text-white/60 leading-relaxed">
                  Engineered with an offline 5-band equalizer, spatial vinyl release explorer, 64-bin real-time spectrum visualizer, and local tag indexing.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => tracks.length > 0 && onPlayTrack(tracks[0])}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-black font-bold text-sm shadow-xl shadow-white/20 hover:scale-105 active:scale-95 transition-all btn-vfx-scale"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Play Spotlight</span>
                  </button>
                  <button
                    onClick={onNavigateToReleases}
                    className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/10 transition-all desktop-hover-glow"
                  >
                    <Disc className="w-4 h-4 text-rose-400" />
                    <span>Spatial Releases</span>
                  </button>
                  <button
                    onClick={onImportClick}
                    className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-white/80 font-semibold text-sm border border-white/5 transition-all desktop-hover-glow"
                  >
                    <FolderOpen className="w-4 h-4 text-emerald-400" />
                    <span>Import Music</span>
                  </button>
                </div>
              </div>

              {tracks.length > 0 && (
                <div className="relative group w-44 h-44 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shadow-2xl border border-white/10 desktop-tilt-card self-center md:self-auto flex-shrink-0">
                  <img
                    src={tracks[0].coverUrl}
                    alt={tracks[0].title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                    <p className="text-xs font-bold text-white truncate">{tracks[0].title}</p>
                    <p className="text-[11px] text-white/60 truncate">{tracks[0].artist}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Spatial Master Releases Shelf (Matches Reference Images) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white">Master Releases & Vinyl</h2>
                <p className="text-xs text-white/40">Spatial discography & catalog metadata</p>
              </div>
              <button
                onClick={onNavigateToReleases}
                className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
              >
                View All Folders →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {releases.slice(0, 4).map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectRelease(rel)}
                  className="group p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/15 cursor-pointer transition-all duration-200 desktop-hover-glow"
                >
                  <div
                    className={`aspect-square overflow-hidden mb-3 shadow-md border border-white/10 ${
                      rel.isVinylCircle ? 'rounded-full p-2 bg-black/40' : 'rounded-xl'
                    }`}
                  >
                    <img
                      src={rel.coverUrl}
                      alt={rel.title}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                        rel.isVinylCircle ? 'rounded-full' : ''
                      }`}
                    />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-white truncate">{rel.title}</h3>
                  <p className="text-[11px] text-white/50 truncate mt-0.5">{rel.artist}</p>
                  <p className="text-[10px] text-white/30 font-mono mt-1">{rel.year} • {rel.tracks.length} tracks</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recently Loaded Tracks */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-white">Recently Loaded</h2>
              <span className="text-xs font-semibold text-white/40">{tracks.length} Songs</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {tracks.slice(0, 5).map((track) => {
                const isThisPlaying = currentTrack?.id === track.id && isPlaying;
                return (
                  <div
                    key={track.id}
                    onClick={() => onPlayTrack(track)}
                    className="group relative p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 cursor-pointer transition-all duration-200 desktop-hover-glow"
                  >
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3 shadow-md border border-white/5">
                      <img
                        src={track.coverUrl}
                        alt={track.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (currentTrack?.id === track.id) {
                            onTogglePlayPause();
                          } else {
                            onPlayTrack(track);
                          }
                        }}
                        className={`absolute right-2 bottom-2 w-10 h-10 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-lg shadow-emerald-500/30 transition-all ${
                          isThisPlaying
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0'
                        }`}
                      >
                        {isThisPlaying ? (
                          <Pause className="w-5 h-5 fill-current" />
                        ) : (
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        )}
                      </button>
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-white truncate">{track.title}</h3>
                    <p className="text-[11px] text-white/50 truncate mt-0.5">{track.artist}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 2. TRACKS / FAVORITES / PLAYLIST VIEW */}
      {(currentView === 'tracks' || currentView === 'favorites' || currentView === 'playlist') && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {viewTitle}
              </h1>
              <p className="text-xs sm:text-sm text-white/50 mt-1">{viewSubtitle}</p>
            </div>
            {displayedTracks.length > 0 && (
              <button
                onClick={() => onPlayTrack(displayedTracks[0])}
                className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-500 text-black font-bold text-xs shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play All</span>
              </button>
            )}
          </div>

          <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider border-b border-white/5">
            <span className="col-span-1 text-center">#</span>
            <span className="col-span-5">Title</span>
            <span className="col-span-3">Album</span>
            <span className="col-span-2">Format</span>
            <span className="col-span-1 text-right flex justify-end items-center">
              <Clock3 className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="space-y-1">
            {displayedTracks.map((track, idx) => {
              const isThisPlaying = currentTrack?.id === track.id && isPlaying;
              const isSelected = currentTrack?.id === track.id;

              return (
                <div
                  key={track.id}
                  onClick={() => onPlayTrack(track)}
                  className={`row-hover-reveal group flex sm:grid grid-cols-12 items-center gap-3 sm:gap-4 px-3 sm:px-4 py-2.5 rounded-2xl cursor-pointer transition-colors border border-transparent ${
                    isSelected
                      ? 'bg-rose-500/15 border-rose-500/30 text-white'
                      : 'hover:bg-white/5 text-white/80'
                  }`}
                >
                  <div className="sm:col-span-1 flex items-center justify-center flex-shrink-0 w-6">
                    {isThisPlaying ? (
                      <div className="flex items-end gap-0.5 h-3">
                        <span className="w-0.5 bg-emerald-400 eq-bar-1" />
                        <span className="w-0.5 bg-emerald-400 eq-bar-2" />
                        <span className="w-0.5 bg-emerald-400 eq-bar-3" />
                      </div>
                    ) : (
                      <>
                        <span className="text-xs text-white/40 font-mono group-hover:hidden">
                          {idx + 1}
                        </span>
                        <Play className="w-3.5 h-3.5 text-white hidden group-hover:block fill-current" />
                      </>
                    )}
                  </div>

                  <div className="sm:col-span-5 flex items-center gap-3 min-w-0 flex-1">
                    <img
                      src={track.coverUrl}
                      alt={track.title}
                      className="w-10 h-10 rounded-xl object-cover flex-shrink-0 shadow-md border border-white/10"
                    />
                    <div className="min-w-0 pr-2">
                      <p
                        className={`text-xs sm:text-sm font-semibold truncate ${
                          isSelected ? 'text-rose-400 font-bold' : 'text-white'
                        }`}
                      >
                        {track.title}
                      </p>
                      <p className="text-[11px] text-white/50 truncate">{track.artist}</p>
                    </div>
                  </div>

                  <div className="hidden sm:block sm:col-span-3 text-xs text-white/50 truncate">
                    {track.album}
                  </div>

                  <div className="hidden sm:block sm:col-span-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-white/40 font-mono font-semibold uppercase">
                      {track.format || 'AUDIO'}
                    </span>
                  </div>

                  <div className="sm:col-span-1 flex items-center justify-end gap-2 text-xs font-mono text-white/40">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(track.id);
                      }}
                      className={`p-1 rounded-full transition-colors ${
                        track.isFavorite
                          ? 'text-rose-500'
                          : 'text-white/20 hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${track.isFavorite ? 'fill-current' : ''}`}
                      />
                    </button>
                    <span>{formatTime(track.duration)}</span>
                  </div>
                </div>
              );
            })}

            {displayedTracks.length === 0 && (
              <div className="text-center py-20 text-white/40 space-y-3">
                <Music className="w-12 h-12 mx-auto stroke-[1.5]" />
                <p className="text-base font-semibold">No tracks found here.</p>
                <p className="text-xs text-white/30">
                  Use "Import Folder" or "Add Files" above to load your music library!
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. ALBUMS VIEW */}
      {currentView === 'albums' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Albums ({albums.length})
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {albums.map((alb) => (
              <div
                key={alb.album}
                className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all desktop-hover-glow cursor-pointer"
              >
                <div className="aspect-square rounded-xl overflow-hidden mb-3 shadow-lg border border-white/10">
                  <img
                    src={alb.coverUrl}
                    alt={alb.album}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-white truncate">{alb.album}</h3>
                <p className="text-[11px] text-white/50 truncate mt-0.5">{alb.artist}</p>
                <p className="text-[10px] text-white/30 font-mono mt-1">{alb.count} tracks</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. ARTISTS VIEW */}
      {currentView === 'artists' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Artists ({artists.length})
          </h1>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {artists.map((art) => (
              <div
                key={art.artist}
                className="flex flex-col items-center p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all desktop-hover-glow cursor-pointer text-center"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden mb-3 shadow-lg border-2 border-white/10">
                  <img
                    src={art.coverUrl}
                    alt={art.artist}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-white truncate max-w-full">
                  {art.artist}
                </h3>
                <p className="text-[10px] text-white/40 font-mono mt-0.5">{art.count} tracks</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
