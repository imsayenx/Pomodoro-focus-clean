import { FeedbackEvent } from '../entities/Feedback';
import { TimerMode } from '../entities/TimerMode';
import { tickSession } from '../logic/pomodoroStateMachine';
import { registerCompletedInterval } from '../logic/statsCalculator';
import { FeedbackRepository } from '../repositories/FeedbackRepository';
import { SessionRepository } from '../repositories/SessionRepository';
import { StatsRepository } from '../repositories/StatsRepository';
import { Clock } from '../services/Clock';
import { TickScheduler } from '../services/TickScheduler';
import { emitFeedbackSafely } from './emitFeedbackSafely';

export class TickTimerUseCase {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly stats: StatsRepository,
    private readonly scheduler: TickScheduler,
    private readonly clock: Clock,
    private readonly feedback: FeedbackRepository,
  ) {}

  execute(): void {
    const current = this.sessions.get();
    const { session, justCompleted } = tickSession(current, this.clock.now());
    if (session === current) {
      return;
    }
    this.sessions.save(session);
    if (!justCompleted) {
      return;
    }
    this.scheduler.stop();
    this.stats.save(registerCompletedInterval(this.stats.get(), session.mode, session.durationMs));
    const event = session.mode === TimerMode.Focus ? FeedbackEvent.FocusCompleted : FeedbackEvent.BreakCompleted;
    emitFeedbackSafely(this.feedback, event);
  }
}
