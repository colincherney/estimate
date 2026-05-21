import { Platform } from 'react-native';

import { Fonts } from './theme';

export const COLOR = {
  bg: '#F5F2EC',
  bgCard: '#FFFFFF',
  ink: '#1A1A1A',
  ink2: '#3A3A3A',
  mute: '#8A8780',
  line: 'rgba(26,26,26,0.08)',
  accent: '#1A3A6E',
  good: '#2E7D5B',
  warn: '#C76B3B',
};

export const SERIF = Platform.select({ ios: Fonts.serif, android: 'serif', default: 'Georgia' });
export const MONO = Platform.select({ ios: Fonts.mono, android: 'monospace', default: 'Menlo' });

export type SceneKey = 'ocean' | 'sky' | 'space' | 'mountain' | 'stadium';

export const SCENE_DOT_COLOR: Record<SceneKey, string> = {
  ocean: '#1F3A56',
  space: '#6B3A4F',
  mountain: '#4A5566',
  sky: '#8FAED6',
  stadium: '#B05E2E',
};

export function formatN(n: number) {
  n = Math.round(n);
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1) + 'M';
  return n.toLocaleString('en-US');
}

export function accuracy(guess: number, actual: number) {
  if (guess <= 0 && actual <= 0) return 1;
  const ratio = Math.min(guess, actual) / Math.max(guess, actual);
  return Math.max(0, Math.min(1, Math.pow(ratio, 0.8)));
}

export function accLabel(a: number) {
  if (a >= 0.92) return 'Uncanny';
  if (a >= 0.8) return 'Sharp';
  if (a >= 0.6) return 'Close';
  if (a >= 0.35) return 'Off';
  return 'Way off';
}

export function accColor(a: number) {
  if (a >= 0.8) return COLOR.good;
  if (a >= 0.5) return '#9A7B3A';
  return COLOR.warn;
}

export type Question = {
  id: string;
  category: string;
  scene: SceneKey;
  prompt: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  start: number;
  actual: number;
  insight: string;
  chip: string;
};

export const QUESTIONS: Question[] = [
  {
    id: 'flights',
    category: 'Civilization',
    scene: 'sky',
    prompt: 'How many commercial flights are airborne right now?',
    unit: 'flights',
    min: 0,
    max: 25000,
    step: 100,
    start: 8000,
    actual: 10000,
    insight:
      'On a typical weekday, there are roughly 10,000 commercial flights in the air at any given moment — carrying about 1.3 million people.',
    chip: 'Right now, somewhere over the world',
  },
  {
    id: 'ocean',
    category: 'Scale',
    scene: 'ocean',
    prompt: 'How deep is the Mariana Trench at its deepest point?',
    unit: 'm',
    min: 0,
    max: 15000,
    step: 50,
    start: 4000,
    actual: 10935,
    insight:
      '10,935 metres — deeper than Mount Everest is tall. If you dropped Everest into the trench, its peak would still sit 2 km under the waves.',
    chip: 'Challenger Deep, Pacific Ocean',
  },
  {
    id: 'space',
    category: 'Science',
    scene: 'space',
    prompt: 'How long does sunlight take to reach Earth?',
    unit: 'seconds',
    min: 0,
    max: 1800,
    step: 5,
    start: 300,
    actual: 500,
    insight:
      'About 8 minutes 20 seconds — roughly 500 seconds. The sun you see has already lived eight minutes into your past.',
    chip: '150 million km away',
  },
  {
    id: 'mountain',
    category: 'Geography',
    scene: 'mountain',
    prompt: 'How tall is Mount Everest from sea level?',
    unit: 'm',
    min: 0,
    max: 12000,
    step: 25,
    start: 5000,
    actual: 8849,
    insight:
      '8,849 metres — about 80% of cruising altitude for a commercial jet. Planes fly only 2 km higher than its summit.',
    chip: 'Sagarmāthā, Himalayas',
  },
  {
    id: 'stadium',
    category: 'Civilization',
    scene: 'stadium',
    prompt: 'What is the capacity of Maracanã Stadium?',
    unit: 'people',
    min: 0,
    max: 200000,
    step: 500,
    start: 50000,
    actual: 78838,
    insight:
      '78,838 seats today — but in 1950 it packed in 199,854 fans for the World Cup final. The largest crowd in football history.',
    chip: 'Rio de Janeiro, Brazil',
  },
];
