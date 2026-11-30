import { useCallback, useSyncExternalStore } from 'react';
import { SessionStatsSummary } from '../../domain/entities/SessionStats';
import { useContainer } from '../../di/ContainerProvider';

export interface SessionStatsViewModel {
  readonly summary: SessionStatsSummary;
  readonly clearStats: () => void;
}

export const useSessionStats = (): SessionStatsViewModel => {
  const { observeSessionStats, resetSessionStats } = useContainer();
  const summary = useSyncExternalStore(observeSessionStats.subscribe, observeSessionStats.getSnapshot);
  const clearStats = useCallback(() => {
    resetSessionStats.execute();
  }, [resetSessionStats]);
  return { summary, clearStats };
};
