import type { Track } from '../types/music';

// Lightweight, resilient browser-compatible ID3 tag parser
export async function parseAudioFile(file: File): Promise<Track> {
  const url = URL.createObjectURL(file);
  const defaultTitle = file.name.replace(/\.[^/.]+$/, '');
  
  let title = defaultTitle;
  let artist = 'Unknown Artist';
  let album = 'Local Audio';
  let coverUrl = '';
  let duration = 0;

  try {
    const buffer = await file.slice(0, 500 * 1024).arrayBuffer();
    const uint8 = new Uint8Array(buffer);

    if (uint8[0] === 0x49 && uint8[1] === 0x44 && uint8[2] === 0x33) {
      const latinDecoder = new TextDecoder('iso-8859-1');
      const rawString = latinDecoder.decode(uint8);

      const tit2Idx = rawString.indexOf('TIT2');
      if (tit2Idx !== -1) {
        const str = rawString.slice(tit2Idx + 10, tit2Idx + 80).replace(/[^\x20-\x7E]/g, '').trim();
        if (str.length > 1) title = str;
      }

      const tpe1Idx = rawString.indexOf('TPE1');
      if (tpe1Idx !== -1) {
        const str = rawString.slice(tpe1Idx + 10, tpe1Idx + 80).replace(/[^\x20-\x7E]/g, '').trim();
        if (str.length > 1) artist = str;
      }

      const talbIdx = rawString.indexOf('TALB');
      if (talbIdx !== -1) {
        const str = rawString.slice(talbIdx + 10, talbIdx + 80).replace(/[^\x20-\x7E]/g, '').trim();
        if (str.length > 1) album = str;
      }

      const apicIdx = rawString.indexOf('APIC');
      if (apicIdx !== -1) {
        const startSearch = apicIdx;
        const endSearch = Math.min(uint8.length, apicIdx + 400 * 1024);
        
        for (let i = startSearch; i < endSearch - 4; i++) {
          if (uint8[i] === 0xff && uint8[i + 1] === 0xd8 && uint8[i + 2] === 0xff) {
            const imgBlob = new Blob([file.slice(i)], { type: 'image/jpeg' });
            coverUrl = URL.createObjectURL(imgBlob);
            break;
          }
          if (uint8[i] === 0x89 && uint8[i + 1] === 0x50 && uint8[i + 2] === 0x4e && uint8[i + 3] === 0x43) {
            const imgBlob = new Blob([file.slice(i)], { type: 'image/png' });
            coverUrl = URL.createObjectURL(imgBlob);
            break;
          }
        }
      }
    }
  } catch (err) {
    console.warn('Metadata tag extraction note:', err);
  }

  try {
    duration = await new Promise<number>((resolve) => {
      const tempAudio = new Audio();
      tempAudio.src = url;
      tempAudio.addEventListener('loadedmetadata', () => {
        resolve(tempAudio.duration || 0);
      });
      tempAudio.addEventListener('error', () => {
        resolve(0);
      });
      setTimeout(() => resolve(0), 1500);
    });
  } catch {
    duration = 0;
  }

  return {
    id: `local-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    title,
    artist,
    album,
    duration,
    url,
    coverUrl: coverUrl || getRandomGradientCover(title),
    format: file.name.split('.').pop()?.toUpperCase() || 'AUDIO',
    dateAdded: Date.now(),
  };
}

export function getRandomGradientCover(seed: string): string {
  const hues = [
    ['#fa2d48', '#f94c86', '#9055ff'],
    ['#1ed760', '#10843f', '#09361a'],
    ['#af23df', '#fa2d48', '#ff7d3b'],
    ['#0071e3', '#42a5f5', '#7e57c2'],
    ['#ff2d55', '#ff9500', '#ffcc00'],
    ['#5856d6', '#af52de', '#ff2d55'],
  ];
  
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colorSet = hues[Math.abs(hash) % hues.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorSet[0]}" />
        <stop offset="50%" stop-color="${colorSet[1]}" />
        <stop offset="100%" stop-color="${colorSet[2]}" />
      </linearGradient>
      <radialGradient id="r" cx="80%" cy="20%" r="60%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)" />
    <circle cx="220" cy="80" r="140" fill="url(#r)" />
    <circle cx="150" cy="150" r="42" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="4" />
    <path d="M142 135 L165 150 L142 165 Z" fill="rgba(255,255,255,0.7)" />
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

