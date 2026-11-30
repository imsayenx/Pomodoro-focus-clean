import { PomodoroSession } from '../entities/PomodoroSession';

export type Unsubscribe = () => void;

export interface SessionRepository {
  get(): PomodoroSession;
  save(session: PomodoroSession): void;
  subscribe(listener: () => void): Unsubscribe;
}
