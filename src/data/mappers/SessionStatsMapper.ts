import { SessionStats } from '../../domain/entities/SessionStats';
import { SessionStatsDto } from '../dtos/SessionStatsDto';

const toSafeCount = (value: number): number => (Number.isFinite(value) && value > 0 ? Math.floor(value) : 0);

export const SessionStatsMapper = {
  toDomain(dto: SessionStatsDto): SessionStats {
    const startedAt = Date.parse(dto.started_at_iso);
    return {
      focusedMs: toSafeCount(dto.focused_ms),
      completedFocusCycles: toSafeCount(dto.focus_cycles),
      completedShortBreaks: toSafeCount(dto.short_breaks),
      completedLongBreaks: toSafeCount(dto.long_breaks),
      interruptions: toSafeCount(dto.interruptions),
      sessionStartedAt: Number.isNaN(startedAt) ? Date.now() : startedAt,
    };
  },

  toDto(stats: SessionStats): SessionStatsDto {
    return {
      focused_ms: stats.focusedMs,
      focus_cycles: stats.completedFocusCycles,
      short_breaks: stats.completedShortBreaks,
      long_breaks: stats.completedLongBreaks,
      interruptions: stats.interruptions,
      started_at_iso: new Date(stats.sessionStartedAt).toISOString(),
    };
  },
};
