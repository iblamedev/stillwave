import React, { useState, useEffect, useCallback } from 'react';
import type { Track, RepeatMode, EqualizerSettings, AlbumRelease } from './types/music';
import { audioEngine } from './utils/audioEngine';
import { parseAudioFile } from './utils/metadataParser';
import { INITIAL_DEMO_TRACKS, DEMO_ALBUM_RELEASES } from './utils/demoTracks';
import { SpatialMainWindow } from './components/SpatialMainWindow';
import { SpatialPlayerCapsule } from './components/SpatialPlayerCapsule';
import { AlbumReleaseModal } from './components/AlbumReleaseModal';
import { FullPlayerModal } from './components/FullPlayerModal';
import { EqualizerModal } from './components/EqualizerModal';

export function App() {
  const [tracks, setTracks] = useState<Track[]>(() => {
    const saved = localStorage.getItem('stillwave_tracks');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.warn('Could not load saved tracks:', e);
      }
    }
    return INITIAL_DEMO_TRACKS;
  });

  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');

  const [selectedRelease, setSelectedRelease] = useState<AlbumRelease | null>(null);

  const [equalizerSettings, setEqualizerSettings] = useState<EqualizerSettings>({
    bass: 4,
    lowMid: 2,
    mid: 0,
    highMid: 2,
    treble: 5,
    preset: 'Electronic',
  });

  const [isFullPlayerOpen, setIsFullPlayerOpen] = useState<boolean>(false);
  const [isEqualizerOpen, setIsEqualizerOpen] = useState<boolean>(false);
  const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);

  const currentTrack = tracks[currentTrackIndex] || null;

  useEffect(() => {
    audioEngine.setEqualizer(equalizerSettings);
  }, [equalizerSettings]);

  useEffect(() => {
    audioEngine.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  const handleNextTrack = useCallback(async () => {
    if (tracks.length === 0) return;

    if (repeatMode === 'one') {
      audioEngine.seek(0);
      await audioEngine.play();
      setIsPlaying(true);
      return;
    }

    let nextIdx = currentTrackIndex + 1;
    if (isShuffle) {
      nextIdx = Math.floor(Math.random() * tracks.length);
    } else if (nextIdx >= tracks.length) {
      if (repeatMode === 'all') {
        nextIdx = 0;
      } else {
        setIsPlaying(false);
        return;
      }
    }

    setCurrentTrackIndex(nextIdx);
    const nextTrack = tracks[nextIdx];
    if (nextTrack) {
      audioEngine.loadTrack(nextTrack.url);
      try {
        await audioEngine.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('Playback error:', err);
      }
    }
  }, [tracks, currentTrackIndex, repeatMode, isShuffle]);

  useEffect(() => {
    const audio = audioEngine.getAudioElement();

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      handleNextTrack();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [tracks, currentTrackIndex, repeatMode, isShuffle, handleNextTrack]);

  const togglePlayPause = async () => {
    if (!currentTrack) return;
    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioEngine.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('Playback error:', err);
      }
    }
  };

  const playTrack = async (track: Track) => {
    const idx = tracks.findIndex((t) => t.id === track.id || t.title === track.title);
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
      audioEngine.loadTrack(tracks[idx].url || track.url);
      try {
        await audioEngine.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('Playback error:', err);
      }
    } else {
      setTracks((prev) => [track, ...prev]);
      setCurrentTrackIndex(0);
      audioEngine.loadTrack(track.url);
      try {
        await audioEngine.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('Playback error:', err);
      }
    }
  };

  const playAllTracks = async (newTracks: Track[]) => {
    if (newTracks.length === 0) return;
    setTracks((prev) => [...newTracks, ...prev]);
    setCurrentTrackIndex(0);
    audioEngine.loadTrack(newTracks[0].url);
    try {
      await audioEngine.play();
      setIsPlaying(true);
    } catch (err) {
      console.warn('Playback error:', err);
    }
  };

  const handlePrevTrack = useCallback(async () => {
    if (tracks.length === 0) return;

    if (currentTime > 3) {
      audioEngine.seek(0);
      return;
    }

    let prevIdx = currentTrackIndex - 1;
    if (prevIdx < 0) {
      prevIdx = tracks.length - 1;
    }

    setCurrentTrackIndex(prevIdx);
    const prevTrack = tracks[prevIdx];
    if (prevTrack) {
      audioEngine.loadTrack(prevTrack.url);
      try {
        await audioEngine.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('Playback error:', err);
      }
    }
  }, [tracks, currentTrackIndex, currentTime]);

  const handleSeek = (time: number) => {
    setCurrentTime(time);
    audioEngine.seek(time);
  };

  const handleToggleFavorite = (id: string) => {
    setTracks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isFavorite: !t.isFavorite } : t))
    );
  };

  const handleImportFiles = async (fileList: FileList) => {
    const audioFiles = Array.from(fileList).filter((f) =>
      f.type.startsWith('audio/') || /\.(mp3|wav|ogg|flac|m4a|aac)$/i.test(f.name)
    );

    if (audioFiles.length === 0) return;

    const newTracks: Track[] = [];
    for (const f of audioFiles) {
      try {
        const parsed = await parseAudioFile(f);
        newTracks.push(parsed);
      } catch (e) {
        console.warn('Could not parse:', f.name, e);
      }
    }

    if (newTracks.length > 0) {
      setTracks((prev) => [...newTracks, ...prev]);
      playTrack(newTracks[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };
  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };
  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    if (e.dataTransfer.files) {
      await handleImportFiles(e.dataTransfer.files);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="relative w-screen h-screen overflow-hidden bg-transparent flex flex-col items-center justify-center p-4 sm:p-8 font-sans select-none"
    >
      {/* Drag & Drop Visual Overlay */}
      {isDraggingOver && (
        <div className="absolute inset-0 z-50 bg-rose-600/30 backdrop-blur-md border-4 border-dashed border-rose-400 flex flex-col items-center justify-center pointer-events-none animate-in fade-in">
          <p className="text-2xl font-black tracking-tight text-white">Drop your audio files here</p>
          <p className="text-sm text-white/80 mt-1">Instant offline playback & tag indexing</p>
        </div>
      )}

      {/* Floating Spatial Main Window */}
      <SpatialMainWindow
        releases={DEMO_ALBUM_RELEASES}
        onSelectRelease={(rel) => setSelectedRelease(rel)}
        onImportClick={() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.multiple = true;
          input.accept = 'audio/*';
          input.onchange = (e) => {
            const files = (e.target as HTMLInputElement).files;
            if (files) handleImportFiles(files);
          };
          input.click();
        }}
        onOpenEqualizer={() => setIsEqualizerOpen(true)}
      />

      {/* Floating Bottom Spatial Player Capsule */}
      <SpatialPlayerCapsule
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        isShuffle={isShuffle}
        repeatMode={repeatMode}
        onPlayPause={togglePlayPause}
        onNext={handleNextTrack}
        onPrev={handlePrevTrack}
        onSeek={handleSeek}
        onVolumeChange={setVolume}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onToggleShuffle={() => setIsShuffle((prev) => !prev)}
        onToggleRepeat={() =>
          setRepeatMode((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'))
        }
        onToggleFavorite={handleToggleFavorite}
        onOpenFullPlayer={() => setIsFullPlayerOpen(true)}
        onOpenEqualizer={() => setIsEqualizerOpen(true)}
      />

      {/* Spatial Album Release Focus Modal (Matches Image 2) */}
      <AlbumReleaseModal
        release={selectedRelease}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onClose={() => setSelectedRelease(null)}
        onPlayTrack={playTrack}
        onPlayAll={playAllTracks}
      />

      {/* Fullscreen / Time-Synced Lyrics Modal */}
      <FullPlayerModal
        isOpen={isFullPlayerOpen}
        onClose={() => setIsFullPlayerOpen(false)}
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        isShuffle={isShuffle}
        repeatMode={repeatMode}
        onPlayPause={togglePlayPause}
        onNext={handleNextTrack}
        onPrev={handlePrevTrack}
        onSeek={handleSeek}
        onVolumeChange={setVolume}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onToggleShuffle={() => setIsShuffle((prev) => !prev)}
        onToggleRepeat={() =>
          setRepeatMode((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'))
        }
        onToggleFavorite={handleToggleFavorite}
        onOpenEqualizer={() => setIsEqualizerOpen(true)}
      />

      {/* 5-Band Studio Equalizer Modal */}
      <EqualizerModal
        isOpen={isEqualizerOpen}
        onClose={() => setIsEqualizerOpen(false)}
        settings={equalizerSettings}
        onChange={setEqualizerSettings}
      />
    </div>
  );
}

export default App;
