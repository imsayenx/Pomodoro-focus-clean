export type HapticKindDto = 'success' | 'warning' | 'light' | 'medium' | 'heavy' | 'selection';

export interface FeedbackPatternDto {
  haptic: HapticKindDto;
  pulses: number;
  pulseGapMs: number;
  playSound: boolean;
  volume: number;
}

export interface FeedbackChannelsDto {
  audioLoaded: boolean;
  hapticsSupported: boolean;
}
