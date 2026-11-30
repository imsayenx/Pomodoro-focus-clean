import { StyleSheet, Text, View } from 'react-native';
import { FOCUS_CYCLES_PER_LONG_BREAK, TimerMode } from '../../domain/entities/TimerMode';
import { COLORS, MODE_PALETTES } from '../theme/theme';

interface CycleIndicatorProps {
  readonly cyclesInCurrentSet: number;
  readonly cyclesUntilLongBreak: number;
}

export function CycleIndicator({ cyclesInCurrentSet, cyclesUntilLongBreak }: CycleIndicatorProps) {
  const accent = MODE_PALETTES[TimerMode.Focus].accent;
  const caption = cyclesUntilLongBreak === 1
    ? 'El próximo ciclo desbloquea un descanso largo'
    : `${cyclesUntilLongBreak} ciclos para el descanso largo`;

  return (
    <View style={styles.container}>
      <View style={styles.dots}>
        {Array.from({ length: FOCUS_CYCLES_PER_LONG_BREAK }, (_, index) => {
          const filled = index < cyclesInCurrentSet;
          return (
            <View
              key={index}
              style={[styles.dot, filled ? { backgroundColor: accent, borderColor: accent } : styles.dotEmpty]}
            />
          );
        })}
      </View>
      <Text style={styles.caption}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 8,
  },
  dots: {
    flexDirection: 'row',
    gap: 10,
  },
  dot: {
    width: 26,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
  },
  dotEmpty: {
    backgroundColor: 'transparent',
    borderColor: COLORS.surfaceStrong,
  },
  caption: {
    color: COLORS.textFaint,
    fontSize: 13,
    fontWeight: '500',
  },
});
