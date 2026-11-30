import { PomodoroSession, TimerSnapshot } from '../entities/PomodoroSession';
import { FOCUS_CYCLES_PER_LONG_BREAK, TIMER_MODE_DURATIONS_SECONDS, TimerMode } from '../entities/TimerMode';
import { TimerStatus } from '../entities/TimerStatus';
import { PomodoroError, PomodoroErrorCode } from '../errors/PomodoroError';
import { Result, failure, success } from '../shared/Result';

export interface TickOutcome {
  readonly session: PomodoroSession;
  readonly justCompleted: boolean;
}

export const createSession = (mode: TimerMode): PomodoroSession => {
  const durationMs = TIMER_MODE_DURATIONS_SECONDS[mode] * 1000;
  return {
    mode,
    status: TimerStatus.Idle,
    durationMs,
    remainingMs: durationMs,
    endsAt: null,
  };
};

export const startSession = (session: PomodoroSession, now: number): Result<PomodoroSession> => {
  if (session.status !== TimerStatus.Idle && session.status !== TimerStatus.Paused) {
    return failure(PomodoroError.invalidTransition('start', session.status));
  }
  return success({
    ...session,
    status: TimerStatus.Running,
    endsAt: now + session.remainingMs,
  });
};

export const pauseSession = (session: PomodoroSession, now: number): Result<PomodoroSession> => {
  if (session.status !== TimerStatus.Running || session.endsAt === null) {
    return failure(PomodoroError.invalidTransition('pause', session.status));
  }
  return success({
    ...session,
    status: TimerStatus.Paused,
    remainingMs: Math.max(0, session.endsAt - now),
    endsAt: null,
  });
};

export const resetSession = (session: PomodoroSession): PomodoroSession => createSession(session.mode);

export const tickSession = (session: PomodoroSession, now: number): TickOutcome => {
  if (session.status !== TimerStatus.Running || session.endsAt === null) {
    return { session, justCompleted: false };
  }
  const remainingMs = Math.max(0, session.endsAt - now);
  if (remainingMs > 0) {
    return { session: { ...session, remainingMs }, justCompleted: false };
  }
  return {
    session: { ...session, status: TimerStatus.Completed, remainingMs: 0, endsAt: null },
    justCompleted: true,
  };
};

export const resolveNextMode = (completedMode: TimerMode, completedFocusCycles: number): TimerMode => {
  if (completedMode !== TimerMode.Focus) {
    return TimerMode.Focus;
  }
  const isLongBreakDue = completedFocusCycles > 0 && completedFocusCycles % FOCUS_CYCLES_PER_LONG_BREAK === 0;
  return isLongBreakDue ? TimerMode.LongBreak : TimerMode.ShortBreak;
};

export const ensureCompleted = (session: PomodoroSession): Result<PomodoroSession> =>
  session.status === TimerStatus.Completed
    ? success(session)
    : failure(new PomodoroError(PomodoroErrorCode.IntervalNotCompleted, 'Interval is not completed yet'));

export const getElapsedMs = (session: PomodoroSession, now: number): number => {
  const remaining = session.status === TimerStatus.Running && session.endsAt !== null
    ? Math.max(0, session.endsAt - now)
    : session.remainingMs;
  return Math.max(0, session.durationMs - remaining);
};

export const toTimerSnapshot = (session: PomodoroSession): TimerSnapshot => ({
  mode: session.mode,
  status: session.status,
  durationSeconds: Math.round(session.durationMs / 1000),
  remainingSeconds: Math.ceil(session.remainingMs / 1000),
  progress: session.durationMs === 0 ? 0 : 1 - session.remainingMs / session.durationMs,
});
