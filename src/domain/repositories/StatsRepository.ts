import { SessionStats } from '../entities/SessionStats';
import { Unsubscribe } from './SessionRepository';

export interface StatsRepository {
  get(): SessionStats;
  save(stats: SessionStats): void;
  subscribe(listener: () => void): Unsubscribe;
}
