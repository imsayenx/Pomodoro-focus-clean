import { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/theme';

interface StatCardProps {
  readonly icon: ComponentProps<typeof Ionicons>['name'];
  readonly value: string;
  readonly label: string;
  readonly accent: string;
}

export function StatCard({ icon, value, label, accent }: StatCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconBadge, { backgroundColor: `${accent}26` }]}>
        <Ionicons name={icon} size={18} color={accent} />
      </View>
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexBasis: '47%',
    flexGrow: 1,
    padding: 16,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  value: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '500',
  },
});
