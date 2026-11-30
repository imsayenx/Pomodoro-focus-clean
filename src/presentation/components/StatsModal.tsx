import { useEffect, useRef } from 'react';
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SessionStatsSummary } from '../../domain/entities/SessionStats';
import { TimerMode } from '../../domain/entities/TimerMode';
import { COLORS, MODE_PALETTES, RADIUS } from '../theme/theme';
import { formatMinutes, formatTimeOfDay } from '../utils/formatters';
import { EmptyState } from './EmptyState';
import { PressableScale } from './PressableScale';
import { StatCard } from './StatCard';

interface StatsModalProps {
  readonly visible: boolean;
  readonly summary: SessionStatsSummary;
  readonly accent: string;
  readonly onClose: () => void;
  readonly onClear: () => void;
}

export function StatsModal({ visible, summary, accent, onClose, onClear }: StatsModalProps) {
  const insets = useSafeAreaInsets();
  const rate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) {
      rate.setValue(0);
      return;
    }
    Animated.timing(rate, {
      toValue: summary.completionRate,
      duration: 900,
      delay: 200,
      useNativeDriver: false,
    }).start();
  }, [visible, summary.completionRate, rate]);

  const barWidth = rate.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Cerrar resumen" />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Resumen de la sesión</Text>
              <Text style={styles.subtitle}>Desde las {formatTimeOfDay(summary.sessionStartedAt)}</Text>
            </View>
            <PressableScale onPress={onClose} style={styles.closeButton} accessibilityLabel="Cerrar">
              <Ionicons name="close" size={20} color={COLORS.text} />
            </PressableScale>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            {summary.hasActivity ? (
              <>
                <View style={[styles.hero, { borderColor: `${accent}55` }]}>
                  <Text style={styles.heroLabel}>Tiempo enfocado</Text>
                  <Text style={[styles.heroValue, { color: accent }]}>{formatMinutes(summary.totalFocusedMinutes)}</Text>
                </View>

                <View style={styles.grid}>
                  <StatCard
                    icon="flame"
                    value={summary.completedCycles.toString()}
                    label="Ciclos completados"
                    accent={MODE_PALETTES[TimerMode.Focus].accent}
                  />
                  <StatCard
                    icon="cafe"
                    value={summary.breaksTaken.toString()}
                    label="Descansos tomados"
                    accent={MODE_PALETTES[TimerMode.ShortBreak].accent}
                  />
                  <StatCard
                    icon="hand-left"
                    value={summary.interruptions.toString()}
                    label="Interrupciones"
                    accent={COLORS.warning}
                  />
                  <StatCard
                    icon="leaf"
                    value={summary.cyclesUntilLongBreak.toString()}
                    label="Para descanso largo"
                    accent={MODE_PALETTES[TimerMode.LongBreak].accent}
                  />
                </View>

                <View style={styles.rateCard}>
                  <View style={styles.rateHeader}>
                    <Text style={styles.rateLabel}>Tasa de finalización</Text>
                    <Text style={styles.rateValue}>{summary.completionRate}%</Text>
                  </View>
                  <View style={styles.track}>
                    <Animated.View style={[styles.fill, { width: barWidth, backgroundColor: accent }]} />
                  </View>
                  <Text style={styles.rateHint}>Ciclos de enfoque terminados frente a los que reiniciaste.</Text>
                </View>

                <PressableScale onPress={onClear} style={styles.clearButton} accessibilityLabel="Reiniciar estadísticas">
                  <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
                  <Text style={styles.clearText}>Reiniciar estadísticas</Text>
                </PressableScale>
              </>
            ) : (
              <EmptyState
                title="Aún no hay actividad"
                description="Completa tu primer ciclo de enfoque y aquí verás tus minutos, ciclos y descansos de esta sesión."
                accent={accent}
              />
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.overlay,
  },
  sheet: {
    maxHeight: '88%',
    backgroundColor: COLORS.sheet,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    paddingHorizontal: 20,
    paddingTop: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.surfaceStrong,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  title: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  content: {
    gap: 14,
    paddingBottom: 6,
  },
  hero: {
    padding: 20,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    backgroundColor: COLORS.surface,
  },
  heroLabel: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroValue: {
    fontSize: 40,
    fontWeight: '800',
    marginTop: 4,
    fontVariant: ['tabular-nums'],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  rateCard: {
    padding: 16,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  rateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  rateLabel: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '600',
  },
  rateValue: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
  },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.surfaceStrong,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
  },
  rateHint: {
    color: COLORS.textFaint,
    fontSize: 12,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: `${COLORS.danger}55`,
  },
  clearText: {
    color: COLORS.danger,
    fontSize: 15,
    fontWeight: '700',
  },
});
