import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { TimerMode } from '../../domain/entities/TimerMode';
import { COLORS, MODE_PALETTES } from '../theme/theme';

interface LoadingViewProps {
  readonly message: string;
}

export function LoadingView({ message }: LoadingViewProps) {
  const palette = MODE_PALETTES[TimerMode.Focus];
  return (
    <View style={[styles.container, { backgroundColor: palette.background }]}>
      <ActivityIndicator size="large" color={palette.accent} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  text: {
    color: COLORS.textMuted,
    fontSize: 15,
    fontWeight: '500',
  },
});
