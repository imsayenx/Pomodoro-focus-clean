import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/theme';

interface EmptyStateProps {
  readonly title: string;
  readonly description: string;
  readonly accent: string;
}

export function EmptyState({ title, description, accent }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, { borderColor: `${accent}55`, backgroundColor: `${accent}1A` }]}>
        <Ionicons name="hourglass-outline" size={34} color={accent} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 12,
    gap: 10,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: COLORS.textMuted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
