export enum FeedbackEvent {
  Start = 'START',
  Pause = 'PAUSE',
  Reset = 'RESET',
  ModeChange = 'MODE_CHANGE',
  FocusCompleted = 'FOCUS_COMPLETED',
  BreakCompleted = 'BREAK_COMPLETED',
}

export interface FeedbackStatus {
  readonly soundAvailable: boolean;
  readonly hapticsAvailable: boolean;
}
