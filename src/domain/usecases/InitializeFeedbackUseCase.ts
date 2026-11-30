import { FeedbackStatus } from '../entities/Feedback';
import { PomodoroError, PomodoroErrorCode } from '../errors/PomodoroError';
import { FeedbackRepository } from '../repositories/FeedbackRepository';
import { Result, failure, success } from '../shared/Result';

export class InitializeFeedbackUseCase {
  constructor(private readonly feedback: FeedbackRepository) {}

  async execute(): Promise<Result<FeedbackStatus>> {
    try {
      const status = await this.feedback.initialize();
      if (!status.soundAvailable && !status.hapticsAvailable) {
        return failure(new PomodoroError(PomodoroErrorCode.FeedbackUnavailable, 'No feedback channel available'));
      }
      return success(status);
    } catch (error) {
      return failure(new PomodoroError(PomodoroErrorCode.FeedbackUnavailable, PomodoroError.from(error).message));
    }
  }
}
