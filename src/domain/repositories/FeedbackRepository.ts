import { FeedbackEvent, FeedbackStatus } from '../entities/Feedback';

export interface FeedbackRepository {
  initialize(): Promise<FeedbackStatus>;
  emit(event: FeedbackEvent): Promise<void>;
  release(): void;
}
