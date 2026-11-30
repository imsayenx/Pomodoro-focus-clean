import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { CircularTimer } from '../components/CircularTimer';
import { CycleIndicator } from '../components/CycleIndicator';
import { LoadingView } from '../components/LoadingView';
import { MessageBanner } from '../components/MessageBanner';
import { ModeSelector } from '../components/ModeSelector';
import { PressableScale } from '../components/PressableScale';
import { StatsModal } from '../components/StatsModal';
import { TimerControls } from '../components/TimerControls';
import { useFeedbackSetup } from '../hooks/useFeedbackSetup';
import { useModeTransition } from '../hooks/useModeTransition';
import { usePomodoroTimer } from '../hooks/usePomodoroTimer';
import { useSessionStats } from '../hooks/useSessionStats';
import { MODE_PRESENTATION } from '../mappers/modePresentation';
import { COLORS, MODE_PALETTES, RADIUS } from '../theme/theme';
import { formatMinutes } from '../utils/formatters';

export function PomodoroScreen() {
  const setup = useFeedbackSetup();
  const timer = usePomodoroTimer();
  const { summary, clearStats } = useSessionStats();
  const transition = useModeTransition(timer.snapshot.mode);
  const [statsVisible, setStatsVisible] = useState(false);
  const [warningDismissed, setWarningDismissed] = useState(false);

  if (setup.phase === 'loading') {
    return <LoadingView message="Preparando sonido y vibración…" />;
  }

  const palette = MODE_PALETTES[timer.snapshot.mode];
  const presentation = MODE_PRESENTATION[timer.snapshot.mode];
  const setupMessage = setup.phase === 'error' ? setup.message : setup.warning;
  const bannerMessage = timer.errorMessage ?? (warningDismissed ? null : setupMessage);

  return (
    <AnimatedBackground transition={transition}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>Pomodoro Focus</Text>
            <Text style={styles.tagline}>{presentation.tagline}</Text>
          </View>
          <View style={[styles.headerIcon, { backgroundColor: `${palette.accent}22` }]}>
            <Ionicons name={presentation.icon} size={22} color={palette.accent} />
          </View>
        </View>

        <View style={styles.bannerSlot}>
          <MessageBanner
            message={bannerMessage}
            tone={timer.errorMessage !== null || setup.phase === 'error' ? 'error' : 'warning'}
            onDismiss={timer.errorMessage !== null ? timer.dismissError : () => setWarningDismissed(true)}
          />
        </View>

        <ModeSelector activeMode={timer.snapshot.mode} onSelect={timer.selectMode} />

        <View style={styles.timerArea}>
          <CircularTimer snapshot={timer.snapshot} />
          <CycleIndicator
            cyclesInCurrentSet={summary.cyclesInCurrentSet}
            cyclesUntilLongBreak={summary.cyclesUntilLongBreak}
          />
        </View>

        <TimerControls
          mode={timer.snapshot.mode}
          status={timer.snapshot.status}
          nextMode={timer.nextMode}
          onPrimary={timer.primaryAction}
          onReset={timer.reset}
          onOpenStats={() => setStatsVisible(true)}
        />

        <PressableScale
          onPress={() => setStatsVisible(true)}
          style={styles.summaryStrip}
          accessibilityLabel="Abrir resumen de la sesión"
        >
          <View style={styles.summaryItem}>
            <Ionicons name="time-outline" size={16} color={palette.accent} />
            <Text style={styles.summaryText}>{formatMinutes(summary.totalFocusedMinutes)} enfocados</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Ionicons name="checkmark-done" size={16} color={palette.accent} />
            <Text style={styles.summaryText}>
              {summary.completedCycles} {summary.completedCycles === 1 ? 'ciclo' : 'ciclos'}
            </Text>
          </View>
          <Ionicons name="chevron-up" size={16} color={COLORS.textFaint} />
        </PressableScale>
      </SafeAreaView>

      <StatsModal
        visible={statsVisible}
        summary={summary}
        accent={palette.accent}
        onClose={() => setStatsVisible(false)}
        onClear={clearStats}
      />
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tagline: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 2,
  },
  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerSlot: {
    position: 'absolute',
    top: 74,
    left: 22,
    right: 22,
    zIndex: 10,
  },
  timerArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22,
  },
  summaryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  summaryDivider: {
    width: 1,
    height: 16,
    backgroundColor: COLORS.border,
  },
});
