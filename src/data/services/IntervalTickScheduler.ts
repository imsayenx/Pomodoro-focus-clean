import { TickScheduler } from '../../domain/services/TickScheduler';

export class IntervalTickScheduler implements TickScheduler {
  private handle: ReturnType<typeof setInterval> | null = null;

  constructor(private readonly intervalMs: number = 200) {}

  start(onTick: () => void): void {
    this.stop();
    this.handle = setInterval(onTick, this.intervalMs);
  }

  stop(): void {
    if (this.handle !== null) {
      clearInterval(this.handle);
      this.handle = null;
    }
  }
}
