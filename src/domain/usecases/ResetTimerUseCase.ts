import { FeedbackEvent } from '../entities/Feedback';
import { TimerStatus } from '../entities/TimerStatus';
import { getElapsedMs, resetSession } from '../logic/pomodoroStateMachine';
import { registerInterruptedInterval } from '../logic/statsCalculator';
import { FeedbackRepository } from '../repositories/FeedbackRepository';
import { SessionRepository } from '../repositories/SessionRepository';
import { StatsRepository } from '../repositories/StatsRepository';
import { Clock } from '../services/Clock';
import { TickScheduler } from '../services/TickScheduler';
import { Result, success } from '../shared/Result';
import { emitFeedbackSafely } from './emitFeedbackSafely';

export class ResetTimerUseCase {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly stats: StatsRepository,
    private readonly scheduler: TickScheduler,
    private readonly clock: Clock,
    private readonly feedback: FeedbackRepository,
  ) {}

  execute(): Result<void> {
    const session = this.sessions.get();
    this.scheduler.stop();
    if (session.status === TimerStatus.Running || session.status === TimerStatus.Paused) {
      const elapsed = getElapsedMs(session, this.clock.now());
      this.stats.save(registerInterruptedInterval(this.stats.get(), session.mode, elapsed));
    }
    this.sessions.save(resetSession(session));
    emitFeedbackSafely(this.feedback, FeedbackEvent.Reset);
    return success(undefined);
  }
}
