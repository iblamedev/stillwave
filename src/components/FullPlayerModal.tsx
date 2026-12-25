import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  ChevronDown,
  Sliders,
  Mic2,
} from 'lucide-react';

interface FullPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  onOpenEqualizer: () => void;
}

interface ParsedLyric {
  time: number;
  text: string;
}

export const FullPlayerModal: React.FC<FullPlayerModalProps> = ({
  isOpen,
  onClose,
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
  onOpenEqualizer,
}) => {
  const [activeTab, setActiveTab] = useState<'cover' | 'lyrics'>('cover');
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);

  const parsedLyrics = useMemo<ParsedLyric[]>(() => {
    if (!track?.lyrics) return [];
    const lines = track.lyrics.split('\n');
    const result: ParsedLyric[] = [];

    const timeRegex = /\[(\d{2}):(\d{2})\.?(\d{0,3})\]/;
    for (const line of lines) {
      const match = timeRegex.exec(line);
      if (match) {
        const min = parseInt(match[1], 10);
        const sec = parseInt(match[2], 10);
        const ms = match[3] ? parseInt(match[3].padEnd(3, '0').slice(0, 3), 10) : 0;
        const totalSec = min * 60 + sec + ms / 1000;
        const text = line.replace(timeRegex, '').trim();
        if (text) {
          result.push({ time: totalSec, text });
        }
      } else if (line.trim()) {
        result.push({ time: -1, text: line.trim() });
      }
    }
    return result;
  }, [track?.lyrics]);

  const activeLyricIndex = useMemo(() => {
    if (parsedLyrics.length === 0) return -1;
    let idx = -1;
    for (let i = 0; i < parsedLyrics.length; i++) {
      if (parsedLyrics[i].time !== -1 && currentTime >= parsedLyrics[i].time) {
        idx = i;
      }
    }
    return idx;
  }, [parsedLyrics, currentTime]);

  useEffect(() => {
    if (activeTab === 'lyrics' && lyricsContainerRef.current && activeLyricIndex >= 0) {
      const el = lyricsContainerRef.current.children[activeLyricIndex] as HTMLElement;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeLyricIndex, activeTab]);

  if (!isOpen || !track) return null;

  const formatTime = (sec: number) => {
    if (!isFinite(sec) || isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#050508]/95 backdrop-blur-3xl text-white overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[120px] ambient-blob-1"
          style={{ background: 'radial-gradient(circle, #fa2d48 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-[140px] ambient-blob-2"
          style={{ background: 'radial-gradient(circle, #1ed760 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, #af23df 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10 border-b border-white/5">
        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white/80 hover:text-white"
        >
          <ChevronDown className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10">
          <button
            onClick={() => setActiveTab('cover')}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'cover'
                ? 'bg-white text-black shadow-lg shadow-white/20'
                : 'text-white/70 hover:text-white'
            }`}
          >
            Artwork
          </button>
          <button
            onClick={() => setActiveTab('lyrics')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'lyrics'
                ? 'bg-white text-black shadow-lg shadow-white/20'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Mic2 className="w-3.5 h-3.5" />
            Lyrics
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenEqualizer}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all"
            title="Equalizer"
          >
            <Sliders className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-4 max-w-4xl mx-auto w-full overflow-hidden">
        {activeTab === 'cover' ? (
          <div className="flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md animate-in fade-in duration-300">
            <div className="relative group w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 desktop-tilt-card">
              <img
                src={track.coverUrl}
                alt={track.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="w-full mt-6 px-4">
              <Visualizer isPlaying={isPlaying} barCount={48} height={36} />
            </div>

            <div className="w-full mt-6 flex items-center justify-between">
              <div className="min-w-0 pr-4">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight truncate text-white">
                  {track.title}
                </h1>
                <p className="text-sm sm:text-base font-medium text-white/60 truncate mt-0.5">
                  {track.artist} • {track.album}
                </p>
              </div>
              <button
                onClick={() => onToggleFavorite(track.id)}
                className={`p-3 rounded-full transition-all ${
                  track.isFavorite
                    ? 'text-rose-500 bg-rose-500/10'
                    : 'text-white/40 hover:text-white bg-white/5'
                }`}
              >
                <Heart className={`w-6 h-6 ${track.isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        ) : (
          <div
            ref={lyricsContainerRef}
            className="w-full h-full max-h-[60vh] overflow-y-auto px-4 py-8 flex flex-col items-center space-y-6 text-center select-none"
          >
            {parsedLyrics.length > 0 ? (
              parsedLyrics.map((lyric, idx) => {
                const isActive = idx === activeLyricIndex;
                return (
                  <p
                    key={idx}
                    onClick={() => lyric.time >= 0 && onSeek(lyric.time)}
                    className={`cursor-pointer transition-all duration-300 font-bold max-w-xl text-lg sm:text-2xl md:text-3xl leading-relaxed ${
                      isActive
                        ? 'text-white scale-105 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]'
                        : 'text-white/30 hover:text-white/60 scale-95'
                    }`}
                  >
                    {lyric.text}
                  </p>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-white/40">
                <Mic2 className="w-12 h-12 mb-3 stroke-[1.5]" />
                <p className="text-base font-medium">No lyrics available for this track.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 pb-8 pt-2">
        <div className="space-y-1.5">
          <input
            type="range"
            min="0"
            max={duration || 100}
            step="0.1"
            value={currentTime}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-white/20 hover:bg-white/30 rounded-lg appearance-none cursor-pointer accent-white transition-all"
          />
          <div className="flex justify-between text-xs font-mono text-white/50">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <button
            onClick={onToggleShuffle}
            className={`p-3 rounded-full transition-all ${
              isShuffle ? 'text-emerald-400 bg-emerald-400/10' : 'text-white/50 hover:text-white'
            }`}
          >
            <Shuffle className="w-5 h-5" />
          </button>

          <button
            onClick={onPrev}
            className="p-3 text-white/80 hover:text-white transition-all btn-vfx-scale"
          >
            <SkipBack className="w-7 h-7 fill-current" />
          </button>

          <button
            onClick={onPlayPause}
            className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-xl shadow-white/25 hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current ml-1" />
            )}
          </button>

          <button
            onClick={onNext}
            className="p-3 text-white/80 hover:text-white transition-all btn-vfx-scale"
          >
            <SkipForward className="w-7 h-7 fill-current" />
          </button>

          <button
            onClick={onToggleRepeat}
            className={`p-3 rounded-full transition-all ${
              repeatMode !== 'off'
                ? 'text-rose-500 bg-rose-500/10'
                : 'text-white/50 hover:text-white'
            }`}
          >
            {repeatMode === 'one' ? (
              <Repeat1 className="w-5 h-5" />
            ) : (
              <Repeat className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="hidden sm:flex items-center justify-center gap-3 mt-5 max-w-xs mx-auto">
          <button onClick={onToggleMute} className="text-white/60 hover:text-white">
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
            className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
          />
        </div>
      </div>
    </div>
  );
};

