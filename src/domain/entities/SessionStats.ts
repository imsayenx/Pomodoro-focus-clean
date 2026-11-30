export interface SessionStats {
  readonly focusedMs: number;
  readonly completedFocusCycles: number;
  readonly completedShortBreaks: number;
  readonly completedLongBreaks: number;
  readonly interruptions: number;
  readonly sessionStartedAt: number;
}

export interface SessionStatsSummary {
  readonly totalFocusedMinutes: number;
  readonly completedCycles: number;
  readonly breaksTaken: number;
  readonly interruptions: number;
  readonly completionRate: number;
  readonly cyclesInCurrentSet: number;
  readonly cyclesUntilLongBreak: number;
  readonly sessionStartedAt: number;
  readonly hasActivity: boolean;
}
