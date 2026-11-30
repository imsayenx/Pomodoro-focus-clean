import { TimerMode } from './TimerMode';
import { TimerStatus } from './TimerStatus';

export interface PomodoroSession {
  readonly mode: TimerMode;
  readonly status: TimerStatus;
  readonly durationMs: number;
  readonly remainingMs: number;
  readonly endsAt: number | null;
}

export interface TimerSnapshot {
  readonly mode: TimerMode;
  readonly status: TimerStatus;
  readonly durationSeconds: number;
  readonly remainingSeconds: number;
  readonly progress: number;
}
