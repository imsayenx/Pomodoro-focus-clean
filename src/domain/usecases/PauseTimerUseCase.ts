import { FeedbackEvent } from '../entities/Feedback';
import { pauseSession } from '../logic/pomodoroStateMachine';
import { FeedbackRepository } from '../repositories/FeedbackRepository';
import { SessionRepository } from '../repositories/SessionRepository';
import { Clock } from '../services/Clock';
import { TickScheduler } from '../services/TickScheduler';
import { Result, success } from '../shared/Result';
import { emitFeedbackSafely } from './emitFeedbackSafely';

export class PauseTimerUseCase {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly scheduler: TickScheduler,
    private readonly clock: Clock,
    private readonly feedback: FeedbackRepository,
  ) {}

  execute(): Result<void> {
    const result = pauseSession(this.sessions.get(), this.clock.now());
    if (!result.ok) {
      return result;
    }
    this.scheduler.stop();
    this.sessions.save(result.value);
    emitFeedbackSafely(this.feedback, FeedbackEvent.Pause);
    return success(undefined);
  }
}
