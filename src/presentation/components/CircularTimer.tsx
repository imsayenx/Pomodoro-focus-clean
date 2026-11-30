import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { TimerSnapshot } from '../../domain/entities/PomodoroSession';
import { TimerStatus } from '../../domain/entities/TimerStatus';
import { MODE_PRESENTATION, STATUS_LABELS } from '../mappers/modePresentation';
import { COLORS, MODE_PALETTES, RADIUS } from '../theme/theme';
import { formatClock } from '../utils/formatters';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface CircularTimerProps {
  readonly snapshot: TimerSnapshot;
  readonly size?: number;
}

const STROKE = 14;

export function CircularTimer({ snapshot, size = 290 }: CircularTimerProps) {
  const radius = (size - STROKE) / 2;
  const circumference = 2 * Math.PI * radius;
  const palette = MODE_PALETTES[snapshot.mode];
  const progress = useRef(new Animated.Value(snapshot.progress)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: snapshot.progress,
      duration: snapshot.status === TimerStatus.Running ? 220 : 450,
      easing: snapshot.status === TimerStatus.Running ? Easing.linear : Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [snapshot.progress, snapshot.status, progress]);

  useEffect(() => {
    if (snapshot.status !== TimerStatus.Completed && snapshot.status !== TimerStatus.Paused) {
      pulse.setValue(1);
      return;
    }
    const target = snapshot.status === TimerStatus.Completed ? 1.04 : 1.015;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: target, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [snapshot.status, pulse]);

  const dashOffset = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
    extrapolate: 'clamp',
  });

  const gradientId = `ring-${snapshot.mode}`;

  return (
    <Animated.View style={[styles.wrapper, { width: size, height: size, transform: [{ scale: pulse }] }]}>
      <View style={[styles.halo, { width: size - 40, height: size - 40, borderRadius: size, shadowColor: palette.accent }]} />
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={palette.accent} />
            <Stop offset="1" stopColor={palette.accentEnd} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={COLORS.surfaceStrong}
          strokeWidth={STROKE}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeWidth={STROKE}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={dashOffset}
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={styles.center} pointerEvents="none">
        <View style={[styles.statusPill, { borderColor: palette.accent }]}>
          <View style={[styles.statusDot, { backgroundColor: palette.accent }]} />
          <Text style={[styles.statusText, { color: palette.accent }]}>{STATUS_LABELS[snapshot.status]}</Text>
        </View>
        <Text style={styles.time} accessibilityRole="timer">
          {formatClock(snapshot.remainingSeconds)}
        </Text>
        <Text style={styles.modeLabel}>{MODE_PRESENTATION[snapshot.mode].label}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  halo: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.18)',
    shadowOpacity: 0.55,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    marginBottom: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  time: {
    color: COLORS.text,
    fontSize: 68,
    fontWeight: '200',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
  },
  modeLabel: {
    color: COLORS.textMuted,
    fontSize: 15,
    fontWeight: '500',
    marginTop: 2,
  },
});
