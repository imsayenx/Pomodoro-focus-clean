import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const CHIME_SOURCE = require('../../../assets/sounds/chime.wav') as number;

export class AudioDataSource {
  private player: AudioPlayer | null = null;

  async load(): Promise<boolean> {
    if (this.player !== null) {
      return true;
    }
    try {
      await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'duckOthers' });
      this.player = createAudioPlayer(CHIME_SOURCE);
      return true;
    } catch {
      this.player = null;
      return false;
    }
  }

  isLoaded(): boolean {
    return this.player !== null;
  }

  async play(volume: number): Promise<void> {
    if (this.player === null) {
      return;
    }
    this.player.volume = volume;
    await this.player.seekTo(0);
    this.player.play();
  }

  release(): void {
    this.player?.remove();
    this.player = null;
  }
}
