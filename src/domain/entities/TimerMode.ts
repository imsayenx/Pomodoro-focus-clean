export enum TimerMode {
  Focus = 'FOCUS',
  ShortBreak = 'SHORT_BREAK',
  LongBreak = 'LONG_BREAK',
}

export const TIMER_MODE_DURATIONS_SECONDS: Readonly<Record<TimerMode, number>> = {
  [TimerMode.Focus]: 25 * 60,
  [TimerMode.ShortBreak]: 5 * 60,
  [TimerMode.LongBreak]: 15 * 60,
};

export const FOCUS_CYCLES_PER_LONG_BREAK = 4;

export const ALL_TIMER_MODES: readonly TimerMode[] = [
  TimerMode.Focus,
  TimerMode.ShortBreak,
  TimerMode.LongBreak,
];
