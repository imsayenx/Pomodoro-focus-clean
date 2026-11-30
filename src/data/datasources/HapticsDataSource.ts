import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { HapticKindDto } from '../dtos/FeedbackDtos';

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export class HapticsDataSource {
  isSupported(): boolean {
    return Platform.OS === 'ios' || Platform.OS === 'android';
  }

  async play(kind: HapticKindDto, pulses: number, gapMs: number): Promise<void> {
    if (!this.isSupported()) {
      return;
    }
    for (let pulse = 0; pulse < pulses; pulse += 1) {
      await this.playOnce(kind);
      if (pulse < pulses - 1) {
        await wait(gapMs);
      }
    }
  }

  private playOnce(kind: HapticKindDto): Promise<void> {
    switch (kind) {
      case 'success':
        return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      case 'warning':
        return Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      case 'light':
        return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      case 'medium':
        return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      case 'heavy':
        return Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      case 'selection':
        return Haptics.selectionAsync();
    }
  }
}
