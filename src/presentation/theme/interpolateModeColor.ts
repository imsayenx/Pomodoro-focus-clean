import { Animated } from 'react-native';
import { ALL_TIMER_MODES } from '../../domain/entities/TimerMode';
import { MODE_PALETTES, ModePalette } from './theme';

export const interpolateModeColor = (
  transition: Animated.Value,
  key: keyof ModePalette,
): Animated.AnimatedInterpolation<string> =>
  transition.interpolate({
    inputRange: ALL_TIMER_MODES.map((_, index) => index),
    outputRange: ALL_TIMER_MODES.map((mode) => MODE_PALETTES[mode][key]),
  });
