import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { TimerSnapshot } from '../../domain/entities/PomodoroSession';
import { TimerMode } from '../../domain/entities/TimerMode';
import { TimerStatus } from '../../domain/entities/TimerStatus';
import { Result } from '../../domain/shared/Result';
import { useContainer } from '../../di/ContainerProvider';
import { toErrorMessage } from '../mappers/errorMessageMapper';

const ERROR_VISIBLE_MS = 3500;

export interface PomodoroTimerViewModel {
  readonly snapshot: TimerSnapshot;
  readonly nextMode: TimerMode;
  readonly errorMessage: string | null;
  readonly primaryAction: () => void;
  readonly reset: () => void;
  readonly selectMode: (mode: TimerMode) => void;
  readonly dismissError: () => void;
}

export const usePomodoroTimer = (): PomodoroTimerViewModel => {
  const { observeTimer, startTimer, pauseTimer, resetTimer, changeMode, advanceToNextMode } = useContainer();
  const snapshot = useSyncExternalStore(observeTimer.subscribe, observeTimer.getSnapshot);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissError = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setErrorMessage(null);
  }, []);

  const handle = useCallback((result: Result<void>) => {
    if (result.ok) {
      return;
    }
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }
    setErrorMessage(toErrorMessage(result.error));
    timeoutRef.current = setTimeout(() => setErrorMessage(null), ERROR_VISIBLE_MS);
  }, []);

  useEffect(() => () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  const primaryAction = useCallback(() => {
    switch (snapshot.status) {
      case TimerStatus.Running:
        handle(pauseTimer.execute());
        return;
      case TimerStatus.Completed:
        handle(advanceToNextMode.execute());
        return;
      default:
        handle(startTimer.execute());
    }
  }, [snapshot.status, handle, pauseTimer, advanceToNextMode, startTimer]);

  const reset = useCallback(() => handle(resetTimer.execute()), [handle, resetTimer]);

  const selectMode = useCallback((mode: TimerMode) => handle(changeMode.execute(mode)), [handle, changeMode]);

  return {
    snapshot,
    nextMode: advanceToNextMode.peekNextMode(),
    errorMessage,
    primaryAction,
    reset,
    selectMode,
    dismissError,
  };
};
