import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/theme';

type BannerTone = 'error' | 'warning';

interface MessageBannerProps {
  readonly message: string | null;
  readonly tone: BannerTone;
  readonly onDismiss?: () => void;
}

const TONE_COLOR: Readonly<Record<BannerTone, string>> = {
  error: COLORS.danger,
  warning: COLORS.warning,
};

export function MessageBanner({ message, tone, onDismiss }: MessageBannerProps) {
  const appear = useRef(new Animated.Value(0)).current;
  const lastMessage = useRef<string | null>(message);

  if (message !== null) {
    lastMessage.current = message;
  }

  useEffect(() => {
    Animated.spring(appear, {
      toValue: message === null ? 0 : 1,
      useNativeDriver: true,
      speed: 16,
      bounciness: 6,
    }).start();
  }, [message, appear]);

  if (lastMessage.current === null) {
    return null;
  }

  const color = TONE_COLOR[tone];
  const translateY = appear.interpolate({ inputRange: [0, 1], outputRange: [-24, 0] });

  return (
    <Animated.View
      pointerEvents={message === null ? 'none' : 'auto'}
      style={[styles.banner, { borderColor: `${color}66`, opacity: appear, transform: [{ translateY }] }]}
      accessibilityLiveRegion="polite"
    >
      <Ionicons name={tone === 'error' ? 'alert-circle' : 'volume-mute'} size={20} color={color} />
      <Text style={styles.text}>{lastMessage.current}</Text>
      {onDismiss !== undefined && (
        <Pressable onPress={onDismiss} hitSlop={10} accessibilityLabel="Cerrar mensaje">
          <Ionicons name="close" size={18} color={COLORS.textMuted} />
        </Pressable>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    backgroundColor: 'rgba(20, 20, 28, 0.92)',
  },
  text: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 19,
  },
});
