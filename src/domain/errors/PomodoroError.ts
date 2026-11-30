import { TimerStatus } from '../entities/TimerStatus';

export enum PomodoroErrorCode {
  AlreadyRunning = 'ALREADY_RUNNING',
  NotRunning = 'NOT_RUNNING',
  IntervalAlreadyCompleted = 'INTERVAL_ALREADY_COMPLETED',
  IntervalNotCompleted = 'INTERVAL_NOT_COMPLETED',
  FeedbackUnavailable = 'FEEDBACK_UNAVAILABLE',
  Unknown = 'UNKNOWN',
}

export class PomodoroError extends Error {
  readonly code: PomodoroErrorCode;

  constructor(code: PomodoroErrorCode, message: string) {
    super(message);
    this.name = 'PomodoroError';
    this.code = code;
  }

  static invalidTransition(action: string, status: TimerStatus): PomodoroError {
    if (status === TimerStatus.Running) {
      return new PomodoroError(PomodoroErrorCode.AlreadyRunning, `${action} not allowed while running`);
    }
    if (status === TimerStatus.Completed) {
      return new PomodoroError(PomodoroErrorCode.IntervalAlreadyCompleted, `${action} not allowed after completion`);
    }
    return new PomodoroError(PomodoroErrorCode.NotRunning, `${action} not allowed while ${status}`);
  }

  static from(error: unknown): PomodoroError {
    if (error instanceof PomodoroError) {
      return error;
    }
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new PomodoroError(PomodoroErrorCode.Unknown, message);
  }
}
