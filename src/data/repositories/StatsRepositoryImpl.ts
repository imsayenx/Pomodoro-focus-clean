import { SessionStats } from '../../domain/entities/SessionStats';
import { Unsubscribe } from '../../domain/repositories/SessionRepository';
import { StatsRepository } from '../../domain/repositories/StatsRepository';
import { InMemoryStatsDataSource } from '../datasources/InMemoryStatsDataSource';
import { SessionStatsMapper } from '../mappers/SessionStatsMapper';

export class StatsRepositoryImpl implements StatsRepository {
  private readonly listeners = new Set<() => void>();
  private cache: SessionStats;

  constructor(private readonly dataSource: InMemoryStatsDataSource) {
    this.cache = SessionStatsMapper.toDomain(dataSource.read());
  }

  get(): SessionStats {
    return this.cache;
  }

  save(stats: SessionStats): void {
    this.dataSource.write(SessionStatsMapper.toDto(stats));
    this.cache = SessionStatsMapper.toDomain(this.dataSource.read());
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: () => void): Unsubscribe {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}
