import { PomodoroSession, TimerSnapshot } from '../entities/PomodoroSession';
import { toTimerSnapshot } from '../logic/pomodoroStateMachine';
import { SessionRepository, Unsubscribe } from '../repositories/SessionRepository';

export class ObserveTimerUseCase {
  private lastSession: PomodoroSession | null = null;
  private lastSnapshot: TimerSnapshot | null = null;

  constructor(private readonly sessions: SessionRepository) {}

  subscribe = (listener: () => void): Unsubscribe => this.sessions.subscribe(listener);

  getSnapshot = (): TimerSnapshot => {
    const session = this.sessions.get();
    if (session !== this.lastSession || this.lastSnapshot === null) {
      this.lastSession = session;
      this.lastSnapshot = toTimerSnapshot(session);
    }
    return this.lastSnapshot;
  };
}
