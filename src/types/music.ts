export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  url: string; // Blob URL or audio source URL
  coverUrl?: string; // Embedded art or fallback gradient
  format?: string;
  bitrate?: number;
  year?: string;
  genre?: string;
  lyrics?: string;
  isFavorite?: boolean;
  dateAdded: number;
  // Spatial VisionOS release metadata
  label?: string;
  edition?: string;
  catalogNumber?: string;
  isVinylCircle?: boolean;
}

export interface AlbumRelease {
  id: string;
  title: string;
  artist: string;
  year: string;
  label: string;
  edition: string;
  catalogNumber: string;
  coverUrl: string;
  tracks: Track[];
  isVinylCircle?: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverUrl?: string;
  trackIds: string[];
  createdAt: number;
}

export type RepeatMode = 'off' | 'all' | 'one';

export interface EqualizerSettings {
  bass: number;     // 60Hz (-12dB to +12dB)
  lowMid: number;   // 250Hz
  mid: number;      // 1kHz
  highMid: number;  // 4kHz
  treble: number;   // 12kHz
  preset: string;
}

export type ViewMode = 'home' | 'releases' | 'tracks' | 'albums' | 'artists' | 'favorites' | 'playlist' | 'equalizer';
