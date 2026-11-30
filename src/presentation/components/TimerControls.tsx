import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TimerMode } from '../../domain/entities/TimerMode';
import { TimerStatus } from '../../domain/entities/TimerStatus';
import { MODE_PRESENTATION } from '../mappers/modePresentation';
import { COLORS, MODE_PALETTES } from '../theme/theme';
import { PressableScale } from './PressableScale';

interface TimerControlsProps {
  readonly mode: TimerMode;
  readonly status: TimerStatus;
  readonly nextMode: TimerMode;
  readonly onPrimary: () => void;
  readonly onReset: () => void;
  readonly onOpenStats: () => void;
}

const PRIMARY_ICON: Readonly<Record<TimerStatus, 'play' | 'pause' | 'play-skip-forward'>> = {
  [TimerStatus.Idle]: 'play',
  [TimerStatus.Running]: 'pause',
  [TimerStatus.Paused]: 'play',
  [TimerStatus.Completed]: 'play-skip-forward',
};

const hintFor = (status: TimerStatus, nextMode: TimerMode): string => {
  switch (status) {
    case TimerStatus.Idle:
      return 'Toca para comenzar';
    case TimerStatus.Running:
      return 'Mantén el enfoque';
    case TimerStatus.Paused:
      return 'Toca para continuar';
    case TimerStatus.Completed:
      return `Siguiente: ${MODE_PRESENTATION[nextMode].label}`;
  }
};

export function TimerControls({ mode, status, nextMode, onPrimary, onReset, onOpenStats }: TimerControlsProps) {
  const palette = MODE_PALETTES[mode];
  const canReset = status !== TimerStatus.Idle;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <PressableScale
          onPress={onReset}
          disabled={!canReset}
          style={styles.secondary}
          accessibilityLabel="Reiniciar temporizador"
        >
          <Ionicons name="refresh" size={24} color={COLORS.text} />
        </PressableScale>

        <PressableScale
          onPress={onPrimary}
          style={[styles.primary, { backgroundColor: palette.accent, shadowColor: palette.accent }]}
          accessibilityLabel={status === TimerStatus.Running ? 'Pausar' : 'Iniciar'}
        >
          <Ionicons
            name={PRIMARY_ICON[status]}
            size={36}
            color="#17171F"
            style={status === TimerStatus.Running ? undefined : styles.playOffset}
          />
        </PressableScale>

        <PressableScale onPress={onOpenStats} style={styles.secondary} accessibilityLabel="Ver estadísticas">
          <Ionicons name="stats-chart" size={22} color={COLORS.text} />
        </PressableScale>
      </View>
      <Text style={styles.hint}>{hintFor(status, nextMode)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 28,
  },
  primary: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.6,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  playOffset: {
    marginLeft: 4,
  },
  secondary: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  hint: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
});
