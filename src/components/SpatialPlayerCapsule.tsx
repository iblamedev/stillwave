import React from 'react';
import type { Track, RepeatMode } from '../types/music';
import { Visualizer } from './Visualizer';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Heart,
  Volume2,
  VolumeX,
  Sliders,
  Maximize2,
} from 'lucide-react';

interface SpatialPlayerCapsuleProps {
  track: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  repeatMode: RepeatMode;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onToggleFavorite: (id: string) => void;
  onOpenFullPlayer: () => void;
  onOpenEqualizer: () => void;
}

export const SpatialPlayerCapsule: React.FC<SpatialPlayerCapsuleProps> = ({
  track,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isShuffle,
  repeatMode,
  onPlayPause,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onToggleRepeat,
  onToggleFavorite,
  onOpenFullPlayer,
  onOpenEqualizer,
}) => {
  if (!track) return null;

  const formatTime = (sec: number) => {
    if (!isFinite(sec) || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-4xl w-[92vw] sm:w-auto px-5 py-2.5 rounded-full spatial-capsule flex items-center justify-between gap-4 sm:gap-6 text-white select-none animate-in fade-in slide-in-from-bottom-4 duration-300 window-no-drag">
      {/* Left: Track Info & Artwork */}
      <div className="flex items-center gap-3 min-w-[120px] max-w-[200px]">
        <div
          onClick={onOpenFullPlayer}
          className="relative group w-10 h-10 rounded-xl overflow-hidden cursor-pointer flex-shrink-0 shadow-md border border-white/20"
        >
          <img
            src={track.coverUrl}
            alt={track.title}
            className={`w-full h-full object-cover ${track.isVinylCircle ? 'rounded-full p-0.5' : ''}`}
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Maximize2 className="w-3.5 h-3.5 text-white" />
          </div>
        </div>

        <div className="min-w-0 pr-1">
          <p
            onClick={onOpenFullPlayer}
            className="text-xs font-bold text-white truncate cursor-pointer hover:underline"
          >
            {track.title}
          </p>
          <p className="text-[10px] text-white/50 truncate font-medium">{track.artist}</p>
        </div>

        <button
          onClick={() => onToggleFavorite(track.id)}
          className={`hidden sm:block p-1 rounded-full transition-colors ${
            track.isFavorite ? 'text-rose-500' : 'text-white/30 hover:text-white'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${track.isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Center: Playback Controls & Seek */}
      <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-center max-w-md">
        <button
          onClick={onToggleShuffle}
          className={`hidden md:block p-1 rounded-full transition-colors ${
            isShuffle ? 'text-emerald-400' : 'text-white/40 hover:text-white'
          }`}
          title="Shuffle"
        >
          <Shuffle className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onPrev}
          className="p-1 text-white/70 hover:text-white transition-all btn-vfx-scale"
          title="Previous"
        >
          <SkipBack className="w-4 h-4 fill-current" />
        </button>

        <button
          onClick={onPlayPause}
          className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all flex-shrink-0"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-0.5" />
          )}
        </button>

        <button
          onClick={onNext}
          className="p-1 text-white/70 hover:text-white transition-all btn-vfx-scale"
          title="Next"
        >
          <SkipForward className="w-4 h-4 fill-current" />
        </button>

        <button
          onClick={onToggleRepeat}
          className={`hidden md:block p-1 rounded-full transition-colors ${
            repeatMode !== 'off' ? 'text-rose-500' : 'text-white/40 hover:text-white'
          }`}
          title="Repeat"
        >
          {repeatMode === 'one' ? <Repeat1 className="w-3.5 h-3.5" /> : <Repeat className="w-3.5 h-3.5" />}
        </button>

        {/* Scrub Bar */}
        <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-white/40 min-w-[140px] flex-1">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 100}
            step="0.1"
            value={currentTime}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="w-full h-1 bg-white/20 hover:bg-white/35 rounded-full appearance-none cursor-pointer accent-white transition-all"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: Live Visualizer & Tools */}
      <div className="flex items-center gap-2.5">
        <div
          onClick={onOpenFullPlayer}
          className="w-12 h-5 hidden lg:flex items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
          title="Live Spectrum Visualizer"
        >
          <Visualizer isPlaying={isPlaying} barCount={10} height={16} />
        </div>

        <button
          onClick={onOpenEqualizer}
          className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          title="Equalizer"
        >
          <Sliders className="w-4 h-4" />
        </button>

        {/* Volume */}
        <div className="hidden md:flex items-center gap-1.5">
          <button onClick={onToggleMute} className="text-white/60 hover:text-white">
            {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="w-14 h-1 bg-white/25 rounded-lg appearance-none cursor-pointer accent-white"
          />
        </div>
      </div>
    </div>
  );
};

