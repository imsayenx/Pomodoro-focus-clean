import { FeedbackEvent } from '../entities/Feedback';
import { FeedbackRepository } from '../repositories/FeedbackRepository';

export const emitFeedbackSafely = (feedback: FeedbackRepository, event: FeedbackEvent): void => {
  feedback.emit(event).catch(() => undefined);
};
