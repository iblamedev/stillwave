import React, { useRef } from 'react';
import type { EqualizerSettings } from '../types/music';
import { Sliders, X, RotateCcw } from 'lucide-react';

interface EqualizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: EqualizerSettings;
  onChange: (settings: EqualizerSettings) => void;
}

const PRESETS: Record<string, Omit<EqualizerSettings, 'preset'>> = {
  'Flat': { bass: 0, lowMid: 0, mid: 0, highMid: 0, treble: 0 },
  'Bass Boost': { bass: 9, lowMid: 6, mid: 2, highMid: -1, treble: 1 },
  'Vocal Clarity': { bass: -2, lowMid: 1, mid: 5, highMid: 6, treble: 3 },
  'Acoustic': { bass: 4, lowMid: 2, mid: 1, highMid: 4, treble: 5 },
  'Club & EDM': { bass: 8, lowMid: 4, mid: -2, highMid: 3, treble: 7 },
  'Electronic': { bass: 6, lowMid: 3, mid: 0, highMid: 2, treble: 6 },
};

// Studio Vertical Fader with native Pointer Events (mouse & touch drag)
interface VerticalFaderProps {
  value: number; // -12 to +12
  min?: number;
  max?: number;
  label: string;
  freq: string;
  onChange: (val: number) => void;
}

const VerticalFader: React.FC<VerticalFaderProps> = ({
  value,
  min = -12,
  max = 12,
  label,
  freq,
  onChange,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const calculateValueFromPointer = (clientY: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const height = rect.height;
    // Calculate percentage from bottom (0 at bottom, 1 at top)
    const offsetY = clientY - rect.top;
    const clampedY = Math.max(0, Math.min(height, offsetY));
    const ratioFromBottom = 1 - clampedY / height;
    const rawVal = min + ratioFromBottom * (max - min);
    // Round to nearest integer dB
    const rounded = Math.round(rawVal);
    onChange(Math.max(min, Math.min(max, rounded)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    calculateValueFromPointer(e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons === 1 || e.pointerType === 'touch') {
      calculateValueFromPointer(e.clientY);
    }
  };

  // Percent from bottom (0% at -12dB, 50% at 0dB, 100% at +12dB)
  const percent = ((value - min) / (max - min)) * 100;
  const zeroPercent = ((0 - min) / (max - min)) * 100; // 50%

  return (
    <div className="flex flex-col items-center gap-2 select-none touch-none">
      {/* dB Badge */}
      <span
        className={`text-xs font-mono font-bold transition-colors ${
          value > 0
            ? 'text-rose-400'
            : value < 0
            ? 'text-purple-400'
            : 'text-white/50'
        }`}
      >
        {value > 0 ? `+${value}` : value}dB
      </span>

      {/* Interactive Vertical Fader Track */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        className="relative w-9 h-48 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 flex items-center justify-center cursor-pointer p-1 transition-colors"
      >
        {/* Subtle Center 0dB Notch Line */}
        <div
          className="absolute left-1 right-1 h-[2px] bg-white/20 z-10 pointer-events-none"
          style={{ bottom: `${zeroPercent}%` }}
        />

        {/* Vertical Rail Line */}
        <div className="absolute w-1.5 h-full bg-black/40 rounded-full overflow-hidden">
          {/* Active Level Fill: Fills from center (0dB) up or down */}
          {value >= 0 ? (
            <div
              className="absolute w-full bg-gradient-to-t from-rose-500 to-pink-400 rounded-full transition-all duration-75"
              style={{
                bottom: `${zeroPercent}%`,
                height: `${percent - zeroPercent}%`,
              }}
            />
          ) : (
            <div
              className="absolute w-full bg-gradient-to-b from-purple-500 to-indigo-500 rounded-full transition-all duration-75"
              style={{
                top: `${100 - zeroPercent}%`,
                height: `${zeroPercent - percent}%`,
              }}
            />
          )}
        </div>

        {/* Hardware Fader Thumb / Knob */}
        <div
          className="absolute w-7 h-5 rounded-lg bg-white shadow-[0_4px_12px_rgba(0,0,0,0.8),0_0_12px_rgba(250,45,72,0.4)] border border-white/60 flex items-center justify-center z-20 transition-all duration-75 pointer-events-none"
          style={{
            bottom: `calc(${percent}% - 10px)`,
          }}
        >
          {/* Fader Gripper Lines */}
          <div className="flex flex-col gap-0.5">
            <span className="w-3.5 h-[1.5px] bg-black/40 rounded-full" />
            <span className="w-3.5 h-[1.5px] bg-black/40 rounded-full" />
          </div>
        </div>
      </div>

      {/* Frequency Labels */}
      <div className="text-center mt-1">
        <p className="text-xs font-bold text-white/90">{label}</p>
        <p className="text-[10px] text-white/40 font-mono">{freq}</p>
      </div>
    </div>
  );
};

export const EqualizerModal: React.FC<EqualizerModalProps> = ({
  isOpen,
  onClose,
  settings,
  onChange,
}) => {
  if (!isOpen) return null;

  const handleBandChange = (band: keyof Omit<EqualizerSettings, 'preset'>, val: number) => {
    onChange({
      ...settings,
      [band]: val,
      preset: 'Custom',
    });
  };

  const handlePresetSelect = (presetName: string) => {
    if (PRESETS[presetName]) {
      onChange({
        ...PRESETS[presetName],
        preset: presetName,
      });
    }
  };

  const bands: { key: keyof Omit<EqualizerSettings, 'preset'>; label: string; freq: string }[] = [
    { key: 'bass', label: 'Bass', freq: '60 Hz' },
    { key: 'lowMid', label: 'Low-Mid', freq: '250 Hz' },
    { key: 'mid', label: 'Mid', freq: '1 kHz' },
    { key: 'highMid', label: 'High-Mid', freq: '4 kHz' },
    { key: 'treble', label: 'Treble', freq: '12 kHz' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/10 text-white">
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center shadow-lg shadow-pink-500/20">
              <Sliders className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Studio Equalizer</h2>
              <p className="text-xs text-white/50">5-Band Acoustic Tuning</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preset Selector */}
        <div className="mt-5">
          <label className="text-xs uppercase font-semibold tracking-wider text-white/50 block mb-2">
            Sound Profile
          </label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(PRESETS).map((p) => (
              <button
                key={p}
                onClick={() => handlePresetSelect(p)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  settings.preset === p
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/30'
                    : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/5'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical Studio Faders Grid */}
        <div className="mt-6 grid grid-cols-5 gap-2 sm:gap-4 items-center justify-center py-5 bg-white/5 rounded-3xl border border-white/5 px-2 sm:px-4">
          {bands.map((band) => (
            <VerticalFader
              key={band.key}
              label={band.label}
              freq={band.freq}
              value={settings[band.key]}
              onChange={(val) => handleBandChange(band.key, val)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => handlePresetSelect('Flat')}
            className="flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Flat
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-white text-black font-semibold text-sm hover:bg-white/90 transition-all btn-vfx-scale"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
