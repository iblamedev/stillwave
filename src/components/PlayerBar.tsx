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
  Mic2,
  Maximize2,
} from 'lucide-react';

interface PlayerBarProps {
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
  onToggleQueue?: () => void;
}

export const PlayerBar: React.FC<PlayerBarProps> = ({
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
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-[#0d0d14]/90 backdrop-blur-2xl border-t border-white/10 px-3 sm:px-6 py-2.5 sm:py-3 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 w-1/4 min-w-[140px] max-w-[280px]">
          <div
            onClick={onOpenFullPlayer}
            className="relative group w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 shadow-lg border border-white/10 desktop-hover-glow"
          >
            <img
              src={track.coverUrl}
              alt={track.title}
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Maximize2 className="w-4 h-4 text-white" />
            </div>
          </div>

          <div className="min-w-0 pr-1">
            <h4
              onClick={onOpenFullPlayer}
              className="text-xs sm:text-sm font-bold text-white truncate cursor-pointer hover:underline"
            >
              {track.title}
            </h4>
            <p className="text-[11px] text-white/50 truncate font-medium">
              {track.artist}
            </p>
          </div>

          <button
            onClick={() => onToggleFavorite(track.id)}
            className={`hidden sm:block p-1.5 rounded-full transition-colors ${
              track.isFavorite
                ? 'text-rose-500 hover:text-rose-400'
                : 'text-white/30 hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${track.isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="flex-1 max-w-2xl flex flex-col items-center gap-1.5 px-2">
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={onToggleShuffle}
              className={`hidden sm:block p-1.5 rounded-full transition-colors ${
                isShuffle ? 'text-emerald-400' : 'text-white/40 hover:text-white'
              }`}
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={onPrev}
              className="p-1.5 text-white/70 hover:text-white transition-all btn-vfx-scale"
              title="Previous"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>

            <button
              onClick={onPlayPause}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-black flex items-center justify-center shadow-lg shadow-white/20 hover:scale-105 active:scale-95 transition-all"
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
              className="p-1.5 text-white/70 hover:text-white transition-all btn-vfx-scale"
              title="Next"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>

            <button
              onClick={onToggleRepeat}
              className={`hidden sm:block p-1.5 rounded-full transition-colors ${
                repeatMode !== 'off' ? 'text-rose-500' : 'text-white/40 hover:text-white'
              }`}
              title="Repeat"
            >
              {repeatMode === 'one' ? (
                <Repeat1 className="w-4 h-4" />
              ) : (
                <Repeat className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="w-full flex items-center gap-2 text-[11px] font-mono text-white/40">
            <span className="w-9 text-right">{formatTime(currentTime)}</span>
            <div className="relative flex-1 group py-1 cursor-pointer">
              <input
                type="range"
                min="0"
                max={duration || 100}
                step="0.1"
                value={currentTime}
                onChange={(e) => onSeek(parseFloat(e.target.value))}
                className="w-full h-1 bg-white/15 group-hover:h-1.5 rounded-full appearance-none cursor-pointer accent-white transition-all"
              />
            </div>
            <span className="w-9">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-end gap-3 w-1/4 min-w-[140px]">
          <div
            onClick={onOpenFullPlayer}
            className="w-16 h-6 px-1 flex items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
            title="Open Visualizer"
          >
            <Visualizer isPlaying={isPlaying} barCount={12} height={18} />
          </div>

          <button
            onClick={onOpenFullPlayer}
            className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            title="Lyrics & Canvas"
          >
            <Mic2 className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenEqualizer}
            className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            title="Equalizer"
          >
            <Sliders className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 ml-1">
            <button
              onClick={onToggleMute}
              className="text-white/60 hover:text-white transition-colors"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-20 h-1 bg-white/20 hover:bg-white/30 rounded-lg appearance-none cursor-pointer accent-white"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

