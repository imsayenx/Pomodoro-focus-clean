import { PomodoroSession } from '../../domain/entities/PomodoroSession';
import { TimerMode } from '../../domain/entities/TimerMode';
import { createSession } from '../../domain/logic/pomodoroStateMachine';
import { SessionRepository, Unsubscribe } from '../../domain/repositories/SessionRepository';

export class InMemorySessionRepository implements SessionRepository {
  private readonly listeners = new Set<() => void>();
  private session: PomodoroSession = createSession(TimerMode.Focus);

  get(): PomodoroSession {
    return this.session;
  }

  save(session: PomodoroSession): void {
    this.session = session;
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: () => void): Unsubscribe {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}
