export interface SessionStatsDto {
  focused_ms: number;
  focus_cycles: number;
  short_breaks: number;
  long_breaks: number;
  interruptions: number;
  started_at_iso: string;
}
