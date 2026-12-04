// All texts and data live here (or in a JSON file passed to `npm run render`).
export type VideoProps = {
  brand: string;
  tagline: string;
  title: string;
  subtitle: string;
  chartTitle: string;
  bars: {label: string; value: number}[];
  stats: {value: string; label: string}[];
  disclaimer: string;
  outroLine: string;
  audioFile: string;
};

export const defaultContent: VideoProps = {
  brand: 'MEDIA TREND',
  tagline: 'TECH DOCUMENTARY',
  title: 'The Future of Artificial Intelligence',
  subtitle: 'A short look at where intelligence is heading',
  chartTitle: 'AI adoption index (sample)',
  bars: [
    {label: '2022', value: 22},
    {label: '2023', value: 41},
    {label: '2024', value: 58},
    {label: '2025', value: 77},
    {label: '2026', value: 94},
  ],
  stats: [
    {value: '94%', label: 'sample adoption'},
    {value: '4.3x', label: 'sample growth'},
  ],
  disclaimer: 'SAMPLE DATA - NOT REAL STATISTICS',
  outroLine: 'Subscribe for more',
  audioFile: 'music.wav',
};
