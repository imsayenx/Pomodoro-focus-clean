import { SessionStatsDto } from '../dtos/SessionStatsDto';

export class InMemoryStatsDataSource {
  private record: SessionStatsDto = {
    focused_ms: 0,
    focus_cycles: 0,
    short_breaks: 0,
    long_breaks: 0,
    interruptions: 0,
    started_at_iso: new Date().toISOString(),
  };

  read(): SessionStatsDto {
    return { ...this.record };
  }

  write(dto: SessionStatsDto): void {
    this.record = { ...dto };
  }
}
