import { FeedbackEvent } from '../entities/Feedback';
import { TimerMode } from '../entities/TimerMode';
import { TimerStatus } from '../entities/TimerStatus';
import { createSession, getElapsedMs } from '../logic/pomodoroStateMachine';
import { registerInterruptedInterval } from '../logic/statsCalculator';
import { FeedbackRepository } from '../repositories/FeedbackRepository';
import { SessionRepository } from '../repositories/SessionRepository';
import { StatsRepository } from '../repositories/StatsRepository';
import { Clock } from '../services/Clock';
import { TickScheduler } from '../services/TickScheduler';
import { Result, success } from '../shared/Result';
import { emitFeedbackSafely } from './emitFeedbackSafely';

export class ChangeModeUseCase {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly stats: StatsRepository,
    private readonly scheduler: TickScheduler,
    private readonly clock: Clock,
    private readonly feedback: FeedbackRepository,
  ) {}

  execute(mode: TimerMode): Result<void> {
    const session = this.sessions.get();
    if (session.mode === mode && session.status === TimerStatus.Idle) {
      return success(undefined);
    }
    this.scheduler.stop();
    if (session.status === TimerStatus.Running || session.status === TimerStatus.Paused) {
      const elapsed = getElapsedMs(session, this.clock.now());
      this.stats.save(registerInterruptedInterval(this.stats.get(), session.mode, elapsed));
    }
    this.sessions.save(createSession(mode));
    emitFeedbackSafely(this.feedback, FeedbackEvent.ModeChange);
    return success(undefined);
  }
}
