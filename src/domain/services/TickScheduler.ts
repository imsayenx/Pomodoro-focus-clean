export interface TickScheduler {
  start(onTick: () => void): void;
  stop(): void;
}
