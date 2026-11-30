import { FeedbackEvent, FeedbackStatus } from '../../domain/entities/Feedback';
import { FeedbackChannelsDto, FeedbackPatternDto } from '../dtos/FeedbackDtos';

const PATTERNS: Readonly<Record<FeedbackEvent, FeedbackPatternDto>> = {
  [FeedbackEvent.Start]: { haptic: 'medium', pulses: 1, pulseGapMs: 0, playSound: false, volume: 0 },
  [FeedbackEvent.Pause]: { haptic: 'light', pulses: 1, pulseGapMs: 0, playSound: false, volume: 0 },
  [FeedbackEvent.Reset]: { haptic: 'warning', pulses: 1, pulseGapMs: 0, playSound: false, volume: 0 },
  [FeedbackEvent.ModeChange]: { haptic: 'selection', pulses: 1, pulseGapMs: 0, playSound: false, volume: 0 },
  [FeedbackEvent.FocusCompleted]: { haptic: 'success', pulses: 3, pulseGapMs: 380, playSound: true, volume: 1 },
  [FeedbackEvent.BreakCompleted]: { haptic: 'heavy', pulses: 2, pulseGapMs: 300, playSound: true, volume: 0.85 },
};

export const FeedbackMapper = {
  toPattern(event: FeedbackEvent): FeedbackPatternDto {
    return PATTERNS[event];
  },

  toStatus(channels: FeedbackChannelsDto): FeedbackStatus {
    return {
      soundAvailable: channels.audioLoaded,
      hapticsAvailable: channels.hapticsSupported,
    };
  },
};
