import { SessionStats, SessionStatsSummary } from '../entities/SessionStats';
import { summarizeStats } from '../logic/statsCalculator';
import { Unsubscribe } from '../repositories/SessionRepository';
import { StatsRepository } from '../repositories/StatsRepository';

export class ObserveSessionStatsUseCase {
  private lastStats: SessionStats | null = null;
  private lastSummary: SessionStatsSummary | null = null;

  constructor(private readonly stats: StatsRepository) {}

  subscribe = (listener: () => void): Unsubscribe => this.stats.subscribe(listener);

  getSnapshot = (): SessionStatsSummary => {
    const stats = this.stats.get();
    if (stats !== this.lastStats || this.lastSummary === null) {
      this.lastStats = stats;
      this.lastSummary = summarizeStats(stats);
    }
    return this.lastSummary;
  };
}
