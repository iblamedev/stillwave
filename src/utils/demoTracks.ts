import type { Track, AlbumRelease } from '../types/music';
import { getRandomGradientCover } from './metadataParser';

function createSyntheticAudioWav(freq: number, pattern: 'chill' | 'synthwave' | 'ambient' | 'beats'): string {
  const sampleRate = 22050;
  const durationSec = 16;
  const numSamples = sampleRate * durationSec;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let sample = 0;

    if (pattern === 'synthwave') {
      const noteFreq = freq * [1, 1.25, 1.5, 1.75][Math.floor(t * 4) % 4];
      const bass = Math.sin(2 * Math.PI * (freq / 2) * t);
      const lead = Math.sin(2 * Math.PI * noteFreq * t) * 0.4;
      const kick = Math.exp(-((t % 0.5) * 20)) * Math.sin(2 * Math.PI * 60 * t) * 0.6;
      sample = (bass * 0.35 + lead + kick) * 0.6;
    } else if (pattern === 'chill') {
      const chord = Math.sin(2 * Math.PI * freq * t) +
                    Math.sin(2 * Math.PI * (freq * 1.2) * t) * 0.6 +
                    Math.sin(2 * Math.PI * (freq * 1.5) * t) * 0.4;
      const lfo = 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.5 * t);
      sample = chord * 0.3 * lfo;
    } else if (pattern === 'ambient') {
      const f1 = Math.sin(2 * Math.PI * freq * t);
      const f2 = Math.sin(2 * Math.PI * (freq * 1.498) * t);
      const shimmer = Math.sin(2 * Math.PI * (freq * 3) * t) * 0.15;
      sample = (f1 * 0.4 + f2 * 0.3 + shimmer) * 0.5;
    } else {
      const hat = (Math.random() * 2 - 1) * Math.exp(-((t % 0.25) * 35)) * 0.15;
      const kick = Math.sin(2 * Math.PI * 55 * t) * Math.exp(-((t % 1) * 15)) * 0.6;
      const melody = Math.sin(2 * Math.PI * (freq * [1, 1.12, 1.33, 1.5][Math.floor(t * 2) % 4]) * t) * 0.25;
      sample = (kick + hat + melody) * 0.55;
    }

    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7FFF, true);
    offset += 2;
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

export const INITIAL_DEMO_TRACKS: Track[] = [
  {
    id: 'demo-1',
    title: 'Eat (Live Version)',
    artist: 'Tobe Nwigwe',
    album: 'Cincoriginals',
    duration: 208,
    url: createSyntheticAudioWav(220, 'beats'),
    coverUrl: getRandomGradientCover('Tobe Nwigwe Cincoriginals'),
    genre: 'Hip-Hop',
    year: '2022',
    label: 'Tobe Nwigwe LLC',
    edition: 'Vinyl, LP, Limited Edition, Stereo',
    catalogNumber: '12", 45 RPM, EP',
    isVinylCircle: true,
    isFavorite: true,
    dateAdded: Date.now() - 3600000,
    lyrics: `[00:00.00] Stillwave spatial audio active\n[00:04.00] Tobe on the rhythm with the family in sync\n[00:08.00] Live version echo through the living room\n[00:12.00] Authentic vinyl dynamics untouched`,
  },
  {
    id: 'demo-2',
    title: 'Maggot Brain',
    artist: 'Funkadelic',
    album: 'Maggot Brain',
    duration: 620,
    url: createSyntheticAudioWav(196, 'synthwave'),
    coverUrl: getRandomGradientCover('Maggot Brain Funkadelic'),
    genre: 'Funk / Psychedelic',
    year: '2016',
    label: '4 Men With Beards',
    edition: 'LP, Album, Limited Edition, Reissue',
    catalogNumber: 'WB 2016 RE',
    isVinylCircle: false,
    isFavorite: true,
    dateAdded: Date.now() - 7200000,
    lyrics: `[00:00.00] Mother Earth is pregnant for the third time\n[00:08.00] For y'all have knocked her up\n[00:16.00] Guitar echoes vibrating the cosmic realm`,
  },
  {
    id: 'demo-3',
    title: 'Last Year Was Weird, Vol. 2',
    artist: 'Tkay Maidza',
    album: 'Last Year Was Weird, Vol. 2',
    duration: 195,
    url: createSyntheticAudioWav(261.63, 'beats'),
    coverUrl: getRandomGradientCover('Last Year Was Weird Tkay Maidza'),
    genre: 'Electronic / Pop',
    year: '2021',
    label: '4AD',
    edition: '12", 45 RPM, EP, Limited Edition',
    catalogNumber: '4AD0318LP',
    isVinylCircle: false,
    isFavorite: false,
    dateAdded: Date.now() - 10800000,
    lyrics: `[00:00.00] Shifting tempo in the fluorescent glow\n[00:05.00] Neon synths bouncing on the stereo\n[00:10.00] Last year was weird but we hold the groove`,
  },
  {
    id: 'demo-4',
    title: 'King James (Ventura)',
    artist: 'Anderson .Paak',
    album: 'Ventura',
    duration: 198,
    url: createSyntheticAudioWav(293.66, 'chill'),
    coverUrl: getRandomGradientCover('Anderson Paak Ventura'),
    genre: 'Soul / R&B',
    year: '2019',
    label: 'Aftermath Entertainment',
    edition: 'LP, Album',
    catalogNumber: 'Aftermath 2019',
    isVinylCircle: false,
    isFavorite: true,
    dateAdded: Date.now() - 14400000,
    lyrics: `[00:00.00] We couldn't stand to see our children cry\n[00:04.00] If we don't stand for something, tell me why\n[00:08.00] Ventura coast breeze on the turntable`,
  },
  {
    id: 'demo-5',
    title: 'moMINTs in the Garden',
    artist: 'Tobe Nwigwe',
    album: 'moMINTs',
    duration: 212,
    url: createSyntheticAudioWav(185, 'ambient'),
    coverUrl: getRandomGradientCover('Tobe Nwigwe moMINTs'),
    genre: 'Hip-Hop / Soul',
    year: '2022',
    label: 'Tobe Nwigwe LLC - I1584699',
    edition: 'Vinyl LP, Album, Limited Edition, Stereo',
    catalogNumber: 'CHUKWU6 US 2022',
    isVinylCircle: true,
    isFavorite: false,
    dateAdded: Date.now() - 18000000,
    lyrics: `[00:00.00] Mint green aesthetics and pure acoustic warmth\n[00:06.00] Clean frequencies in spatial harmony`,
  },
  {
    id: 'demo-6',
    title: 'A Man And His Soul (Live)',
    artist: 'Ray Charles',
    album: 'Live In Concert',
    duration: 245,
    url: createSyntheticAudioWav(220, 'chill'),
    coverUrl: getRandomGradientCover('Ray Charles Live In Concert'),
    genre: 'Blues / Jazz',
    year: '1967',
    label: 'ABC-Paramount',
    edition: 'LP, Album, Reissue, Stereo',
    catalogNumber: 'ABC 1967',
    isVinylCircle: false,
    isFavorite: true,
    dateAdded: Date.now() - 21600000,
    lyrics: `[00:00.00] Direct live master from the archives\n[00:07.00] Piano chords resonate through the air`,
  },
];

export const DEMO_ALBUM_RELEASES: AlbumRelease[] = [
  {
    id: 'rel-1',
    title: 'Cincoriginals',
    artist: 'Tobe Nwigwe',
    year: '2022',
    label: 'Tobe Nwigwe LLC',
    edition: 'Vinyl, LP, Limited Edition, Reissue',
    catalogNumber: '12", 45 RPM, EP',
    coverUrl: getRandomGradientCover('Tobe Nwigwe Cincoriginals'),
    isVinylCircle: false,
    tracks: [
      { ...INITIAL_DEMO_TRACKS[0], title: 'Eat (Live Version)', duration: 208 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-2', title: 'Wildlings', duration: 222 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-3', title: 'Bozos', duration: 206 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-4', title: 'Father Figure', duration: 261 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-5', title: 'Amber Freestyle #1', duration: 40 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-6', title: 'Head Shots', duration: 192 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-7', title: 'Purple Rain Thing', duration: 218 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-8', title: 'Amber Freestyle #2', duration: 20 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-9', title: 'Pistol', duration: 186 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-10', title: 'Cujo', duration: 195 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-11', title: 'Amber Freestyle #3', duration: 38 },
      { ...INITIAL_DEMO_TRACKS[0], id: 'cinc-12', title: 'The Truth', duration: 172 },
    ],
  },
  {
    id: 'rel-2',
    title: 'Maggot Brain',
    artist: 'Funkadelic',
    year: '2016',
    label: '4 Men With Beards',
    edition: 'LP, Album, Limited Edition, Reissue',
    catalogNumber: 'WB 2016 RE',
    coverUrl: getRandomGradientCover('Maggot Brain Funkadelic'),
    isVinylCircle: false,
    tracks: [
      { ...INITIAL_DEMO_TRACKS[1], title: 'Maggot Brain', duration: 620 },
      { ...INITIAL_DEMO_TRACKS[1], id: 'mag-2', title: 'Can You Get to That', duration: 170 },
      { ...INITIAL_DEMO_TRACKS[1], id: 'mag-3', title: 'Hit It and Quit It', duration: 230 },
      { ...INITIAL_DEMO_TRACKS[1], id: 'mag-4', title: 'Super Stupid', duration: 236 },
    ],
  },
  {
    id: 'rel-3',
    title: 'moMINTs',
    artist: 'Tobe Nwigwe',
    year: '2022',
    label: 'Tobe Nwigwe LLC - I1584699',
    edition: 'Vinyl LP, Album, Limited Edition, Stereo',
    catalogNumber: 'CHUKWU6 US 2022',
    coverUrl: getRandomGradientCover('Tobe Nwigwe moMINTs'),
    isVinylCircle: true,
    tracks: [
      { ...INITIAL_DEMO_TRACKS[4], title: 'Round Here (Part 1)', duration: 184 },
      { ...INITIAL_DEMO_TRACKS[4], id: 'mom-2', title: 'Lord Forgive Me', duration: 226 },
      { ...INITIAL_DEMO_TRACKS[4], id: 'mom-3', title: 'Been Gone', duration: 198 },
      { ...INITIAL_DEMO_TRACKS[4], id: 'mom-4', title: 'Mini Me', duration: 175 },
    ],
  },
  {
    id: 'rel-4',
    title: 'Ventura',
    artist: 'Anderson .Paak',
    year: '2019',
    label: 'Aftermath Entertainment',
    edition: 'LP, Album',
    catalogNumber: 'Aftermath 2019',
    coverUrl: getRandomGradientCover('Anderson Paak Ventura'),
    isVinylCircle: false,
    tracks: [
      { ...INITIAL_DEMO_TRACKS[3], title: 'Come Home', duration: 266 },
      { ...INITIAL_DEMO_TRACKS[3], id: 'ven-2', title: 'Make It Better', duration: 219 },
      { ...INITIAL_DEMO_TRACKS[3], id: 'ven-3', title: 'Reachin 2 Much', duration: 335 },
      { ...INITIAL_DEMO_TRACKS[3], id: 'ven-4', title: 'Winners Circle', duration: 209 },
    ],
  },
];
