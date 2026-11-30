import { SessionStats, SessionStatsSummary } from '../entities/SessionStats';
import { FOCUS_CYCLES_PER_LONG_BREAK, TimerMode } from '../entities/TimerMode';

const MS_PER_MINUTE = 60_000;
const MIN_INTERRUPTION_MS = 1_000;

export const createEmptyStats = (now: number): SessionStats => ({
  focusedMs: 0,
  completedFocusCycles: 0,
  completedShortBreaks: 0,
  completedLongBreaks: 0,
  interruptions: 0,
  sessionStartedAt: now,
});

export const registerCompletedInterval = (
  stats: SessionStats,
  mode: TimerMode,
  durationMs: number,
): SessionStats => {
  switch (mode) {
    case TimerMode.Focus:
      return {
        ...stats,
        focusedMs: stats.focusedMs + durationMs,
        completedFocusCycles: stats.completedFocusCycles + 1,
      };
    case TimerMode.ShortBreak:
      return { ...stats, completedShortBreaks: stats.completedShortBreaks + 1 };
    case TimerMode.LongBreak:
      return { ...stats, completedLongBreaks: stats.completedLongBreaks + 1 };
  }
};

export const registerInterruptedInterval = (
  stats: SessionStats,
  mode: TimerMode,
  elapsedMs: number,
): SessionStats => {
  if (mode !== TimerMode.Focus || elapsedMs < MIN_INTERRUPTION_MS) {
    return stats;
  }
  return {
    ...stats,
    focusedMs: stats.focusedMs + elapsedMs,
    interruptions: stats.interruptions + 1,
  };
};

export const summarizeStats = (stats: SessionStats): SessionStatsSummary => {
  const attempts = stats.completedFocusCycles + stats.interruptions;
  const cyclesInCurrentSet = stats.completedFocusCycles % FOCUS_CYCLES_PER_LONG_BREAK;
  return {
    totalFocusedMinutes: Math.floor(stats.focusedMs / MS_PER_MINUTE),
    completedCycles: stats.completedFocusCycles,
    breaksTaken: stats.completedShortBreaks + stats.completedLongBreaks,
    interruptions: stats.interruptions,
    completionRate: attempts === 0 ? 0 : Math.round((stats.completedFocusCycles / attempts) * 100),
    cyclesInCurrentSet,
    cyclesUntilLongBreak: FOCUS_CYCLES_PER_LONG_BREAK - cyclesInCurrentSet,
    sessionStartedAt: stats.sessionStartedAt,
    hasActivity: stats.focusedMs > 0 || attempts > 0 || stats.completedShortBreaks + stats.completedLongBreaks > 0,
  };
};
