import { AudioDataSource } from '../data/datasources/AudioDataSource';
import { HapticsDataSource } from '../data/datasources/HapticsDataSource';
import { InMemoryStatsDataSource } from '../data/datasources/InMemoryStatsDataSource';
import { FeedbackRepositoryImpl } from '../data/repositories/FeedbackRepositoryImpl';
import { InMemorySessionRepository } from '../data/repositories/InMemorySessionRepository';
import { StatsRepositoryImpl } from '../data/repositories/StatsRepositoryImpl';
import { IntervalTickScheduler } from '../data/services/IntervalTickScheduler';
import { SystemClock } from '../data/services/SystemClock';
import { FeedbackRepository } from '../domain/repositories/FeedbackRepository';
import { SessionRepository } from '../domain/repositories/SessionRepository';
import { StatsRepository } from '../domain/repositories/StatsRepository';
import { Clock } from '../domain/services/Clock';
import { TickScheduler } from '../domain/services/TickScheduler';
import { AdvanceToNextModeUseCase } from '../domain/usecases/AdvanceToNextModeUseCase';
import { ChangeModeUseCase } from '../domain/usecases/ChangeModeUseCase';
import { InitializeFeedbackUseCase } from '../domain/usecases/InitializeFeedbackUseCase';
import { ObserveSessionStatsUseCase } from '../domain/usecases/ObserveSessionStatsUseCase';
import { ObserveTimerUseCase } from '../domain/usecases/ObserveTimerUseCase';
import { PauseTimerUseCase } from '../domain/usecases/PauseTimerUseCase';
import { ReleaseFeedbackUseCase } from '../domain/usecases/ReleaseFeedbackUseCase';
import { ResetSessionStatsUseCase } from '../domain/usecases/ResetSessionStatsUseCase';
import { ResetTimerUseCase } from '../domain/usecases/ResetTimerUseCase';
import { StartTimerUseCase } from '../domain/usecases/StartTimerUseCase';
import { TickTimerUseCase } from '../domain/usecases/TickTimerUseCase';

export interface AppContainer {
  readonly initializeFeedback: InitializeFeedbackUseCase;
  readonly releaseFeedback: ReleaseFeedbackUseCase;
  readonly startTimer: StartTimerUseCase;
  readonly pauseTimer: PauseTimerUseCase;
  readonly resetTimer: ResetTimerUseCase;
  readonly changeMode: ChangeModeUseCase;
  readonly advanceToNextMode: AdvanceToNextModeUseCase;
  readonly observeTimer: ObserveTimerUseCase;
  readonly observeSessionStats: ObserveSessionStatsUseCase;
  readonly resetSessionStats: ResetSessionStatsUseCase;
}

export const createContainer = (): AppContainer => {
  const clock: Clock = new SystemClock();
  const scheduler: TickScheduler = new IntervalTickScheduler(200);

  const sessionRepository: SessionRepository = new InMemorySessionRepository();
  const statsRepository: StatsRepository = new StatsRepositoryImpl(new InMemoryStatsDataSource());
  const feedbackRepository: FeedbackRepository = new FeedbackRepositoryImpl(
    new HapticsDataSource(),
    new AudioDataSource(),
  );

  const tickTimer = new TickTimerUseCase(sessionRepository, statsRepository, scheduler, clock, feedbackRepository);
  const startTimer = new StartTimerUseCase(sessionRepository, scheduler, clock, feedbackRepository, tickTimer);

  return {
    initializeFeedback: new InitializeFeedbackUseCase(feedbackRepository),
    releaseFeedback: new ReleaseFeedbackUseCase(feedbackRepository, scheduler),
    startTimer,
    pauseTimer: new PauseTimerUseCase(sessionRepository, scheduler, clock, feedbackRepository),
    resetTimer: new ResetTimerUseCase(sessionRepository, statsRepository, scheduler, clock, feedbackRepository),
    changeMode: new ChangeModeUseCase(sessionRepository, statsRepository, scheduler, clock, feedbackRepository),
    advanceToNextMode: new AdvanceToNextModeUseCase(sessionRepository, statsRepository, startTimer),
    observeTimer: new ObserveTimerUseCase(sessionRepository),
    observeSessionStats: new ObserveSessionStatsUseCase(statsRepository),
    resetSessionStats: new ResetSessionStatsUseCase(statsRepository, clock),
  };
};
