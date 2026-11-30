import { FeedbackRepository } from '../repositories/FeedbackRepository';
import { TickScheduler } from '../services/TickScheduler';

export class ReleaseFeedbackUseCase {
  constructor(
    private readonly feedback: FeedbackRepository,
    private readonly scheduler: TickScheduler,
  ) {}

  execute(): void {
    this.scheduler.stop();
    this.feedback.release();
  }
}
