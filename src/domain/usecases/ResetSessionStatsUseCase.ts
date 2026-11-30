import { createEmptyStats } from '../logic/statsCalculator';
import { StatsRepository } from '../repositories/StatsRepository';
import { Clock } from '../services/Clock';
import { Result, success } from '../shared/Result';

export class ResetSessionStatsUseCase {
  constructor(
    private readonly stats: StatsRepository,
    private readonly clock: Clock,
  ) {}

  execute(): Result<void> {
    this.stats.save(createEmptyStats(this.clock.now()));
    return success(undefined);
  }
}
