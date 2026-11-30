import { TimerMode } from '../entities/TimerMode';
import { createSession, ensureCompleted, resolveNextMode } from '../logic/pomodoroStateMachine';
import { SessionRepository } from '../repositories/SessionRepository';
import { StatsRepository } from '../repositories/StatsRepository';
import { Result, success } from '../shared/Result';
import { StartTimerUseCase } from './StartTimerUseCase';

export class AdvanceToNextModeUseCase {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly stats: StatsRepository,
    private readonly startTimer: StartTimerUseCase,
  ) {}

  peekNextMode(): TimerMode {
    const session = this.sessions.get();
    return resolveNextMode(session.mode, this.stats.get().completedFocusCycles);
  }

  execute(): Result<void> {
    const completed = ensureCompleted(this.sessions.get());
    if (!completed.ok) {
      return completed;
    }
    const nextMode = resolveNextMode(completed.value.mode, this.stats.get().completedFocusCycles);
    this.sessions.save(createSession(nextMode));
    const started = this.startTimer.execute();
    return started.ok ? success(undefined) : started;
  }
}
