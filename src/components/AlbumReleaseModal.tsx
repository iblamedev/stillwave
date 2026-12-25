import React from 'react';
import type { AlbumRelease, Track } from '../types/music';
import { X, Play, Plus, Check } from 'lucide-react';

interface AlbumReleaseModalProps {
  release: AlbumRelease | null;
  currentTrack: Track | null;
  isPlaying: boolean;
  onClose: () => void;
  onPlayTrack: (track: Track) => void;
  onPlayAll: (tracks: Track[]) => void;
}

export const AlbumReleaseModal: React.FC<AlbumReleaseModalProps> = ({
  release,
  currentTrack,
  isPlaying,
  onClose,
  onPlayTrack,
  onPlayAll,
}) => {
  const [isAdded, setIsAdded] = React.useState(false);

  if (!release) return null;

  const formatTime = (sec: number) => {
    if (!isFinite(sec) || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/60 backdrop-blur-2xl animate-in fade-in duration-200 select-none">
      {/* Floating Spatial Card (Image 2 Match) */}
      <div className="relative w-full max-w-3xl rounded-[32px] bg-[#14151b]/85 backdrop-blur-3xl border border-white/15 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col md:flex-row gap-6 sm:gap-8 max-h-[85vh] overflow-hidden text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-30 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Album Presentation */}
        <div className="w-full md:w-5/12 flex flex-col items-center md:items-start text-center md:text-left flex-shrink-0">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-2xl overflow-hidden shadow-2xl border border-white/15 desktop-tilt-card">
            <img
              src={release.coverUrl}
              alt={release.title}
              className={`w-full h-full object-cover ${
                release.isVinylCircle ? 'rounded-full p-2' : ''
              }`}
            />
          </div>

          <h2 className="text-base sm:text-lg font-bold tracking-tight text-white mt-4">
            {release.artist} - {release.title}
          </h2>
          <p className="text-xs text-white/40 font-medium mt-1">{release.year}</p>
          <p className="text-[11px] text-white/30 font-mono mt-0.5">{release.edition}</p>

          {/* Floating Pill Action Button (Matches image bottom pill) */}
          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={() => onPlayAll(release.tracks)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play Release</span>
            </button>
            <button
              onClick={() => setIsAdded(!isAdded)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white/80 text-xs font-semibold border border-white/10 transition-all"
            >
              {isAdded ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{isAdded ? 'Added' : 'Add to Collection'}</span>
            </button>
          </div>
        </div>

        {/* Right: Clean Tracklist (Image 2 Match) */}
        <div className="flex-1 flex flex-col min-h-0 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 overflow-hidden">
          <h3 className="text-base font-bold text-white mb-3">Tracklist</h3>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-2">
            {release.tracks.map((track, idx) => {
              const isSelected = currentTrack?.title === track.title;
              const isThisPlaying = isSelected && isPlaying;

              return (
                <div
                  key={track.id || idx}
                  onClick={() => onPlayTrack(track)}
                  className={`group flex items-center justify-between py-2 px-3 rounded-xl cursor-pointer transition-colors text-xs ${
                    isSelected
                      ? 'bg-white/15 text-white font-semibold'
                      : 'hover:bg-white/5 text-white/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 pr-2">
                    <span className="w-5 text-white/40 font-mono text-center flex-shrink-0">
                      {isThisPlaying ? (
                        <div className="flex items-end justify-center gap-0.5 h-3">
                          <span className="w-0.5 bg-emerald-400 eq-bar-1" />
                          <span className="w-0.5 bg-emerald-400 eq-bar-2" />
                        </div>
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span className="truncate group-hover:text-white transition-colors">
                      {track.title}
                    </span>
                  </div>

                  <span className="text-white/40 font-mono text-[11px] flex-shrink-0">
                    {formatTime(track.duration)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

