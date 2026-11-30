import { FeedbackEvent } from '../entities/Feedback';
import { startSession } from '../logic/pomodoroStateMachine';
import { FeedbackRepository } from '../repositories/FeedbackRepository';
import { SessionRepository } from '../repositories/SessionRepository';
import { Clock } from '../services/Clock';
import { TickScheduler } from '../services/TickScheduler';
import { Result, success } from '../shared/Result';
import { emitFeedbackSafely } from './emitFeedbackSafely';
import { TickTimerUseCase } from './TickTimerUseCase';

export class StartTimerUseCase {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly scheduler: TickScheduler,
    private readonly clock: Clock,
    private readonly feedback: FeedbackRepository,
    private readonly tickTimer: TickTimerUseCase,
  ) {}

  execute(): Result<void> {
    const result = startSession(this.sessions.get(), this.clock.now());
    if (!result.ok) {
      return result;
    }
    this.sessions.save(result.value);
    this.scheduler.start(() => this.tickTimer.execute());
    emitFeedbackSafely(this.feedback, FeedbackEvent.Start);
    return success(undefined);
  }
}
