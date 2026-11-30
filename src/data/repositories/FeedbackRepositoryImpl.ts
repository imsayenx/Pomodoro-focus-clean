import { FeedbackEvent, FeedbackStatus } from '../../domain/entities/Feedback';
import { FeedbackRepository } from '../../domain/repositories/FeedbackRepository';
import { AudioDataSource } from '../datasources/AudioDataSource';
import { HapticsDataSource } from '../datasources/HapticsDataSource';
import { FeedbackMapper } from '../mappers/FeedbackMapper';

export class FeedbackRepositoryImpl implements FeedbackRepository {
  constructor(
    private readonly haptics: HapticsDataSource,
    private readonly audio: AudioDataSource,
  ) {}

  async initialize(): Promise<FeedbackStatus> {
    const audioLoaded = await this.audio.load();
    return FeedbackMapper.toStatus({
      audioLoaded,
      hapticsSupported: this.haptics.isSupported(),
    });
  }

  async emit(event: FeedbackEvent): Promise<void> {
    const pattern = FeedbackMapper.toPattern(event);
    const tasks: Promise<void>[] = [this.haptics.play(pattern.haptic, pattern.pulses, pattern.pulseGapMs)];
    if (pattern.playSound && this.audio.isLoaded()) {
      tasks.push(this.audio.play(pattern.volume));
    }
    await Promise.all(tasks);
  }

  release(): void {
    this.audio.release();
  }
}
