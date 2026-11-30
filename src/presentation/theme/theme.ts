import { TimerMode } from '../../domain/entities/TimerMode';

export interface ModePalette {
  readonly accent: string;
  readonly accentEnd: string;
  readonly background: string;
  readonly glow: string;
}

export const MODE_PALETTES: Readonly<Record<TimerMode, ModePalette>> = {
  [TimerMode.Focus]: {
    accent: '#FF6B6B',
    accentEnd: '#FFA45C',
    background: '#1A0F1F',
    glow: 'rgba(255, 107, 107, 0.22)',
  },
  [TimerMode.ShortBreak]: {
    accent: '#2FD8A0',
    accentEnd: '#6EE7F9',
    background: '#0A1A1B',
    glow: 'rgba(47, 216, 160, 0.20)',
  },
  [TimerMode.LongBreak]: {
    accent: '#7B8CFF',
    accentEnd: '#C084FC',
    background: '#0F1029',
    glow: 'rgba(123, 140, 255, 0.24)',
  },
};

export const COLORS = {
  text: '#F7F7FB',
  textMuted: 'rgba(247, 247, 251, 0.62)',
  textFaint: 'rgba(247, 247, 251, 0.38)',
  surface: 'rgba(255, 255, 255, 0.06)',
  surfaceStrong: 'rgba(255, 255, 255, 0.12)',
  border: 'rgba(255, 255, 255, 0.10)',
  sheet: '#15151F',
  overlay: 'rgba(0, 0, 0, 0.55)',
  danger: '#FF5C7A',
  warning: '#FFC857',
} as const;

export const RADIUS = {
  sm: 12,
  md: 18,
  lg: 26,
  pill: 999,
} as const;

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
} as const;
