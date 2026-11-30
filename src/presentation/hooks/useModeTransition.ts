import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { ALL_TIMER_MODES, TimerMode } from '../../domain/entities/TimerMode';

export const useModeTransition = (mode: TimerMode): Animated.Value => {
  const value = useRef(new Animated.Value(ALL_TIMER_MODES.indexOf(mode))).current;

  useEffect(() => {
    Animated.timing(value, {
      toValue: ALL_TIMER_MODES.indexOf(mode),
      duration: 650,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [mode, value]);

  return value;
};
