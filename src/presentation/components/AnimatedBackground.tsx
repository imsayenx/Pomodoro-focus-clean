import { ReactNode } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { interpolateModeColor } from '../theme/interpolateModeColor';

interface AnimatedBackgroundProps {
  readonly transition: Animated.Value;
  readonly children: ReactNode;
}

export function AnimatedBackground({ transition, children }: AnimatedBackgroundProps) {
  const background = interpolateModeColor(transition, 'background');
  const glow = interpolateModeColor(transition, 'glow');

  return (
    <Animated.View style={[styles.root, { backgroundColor: background }]}>
      <Animated.View style={[styles.glowTop, { backgroundColor: glow }]} />
      <Animated.View style={[styles.glowBottom, { backgroundColor: glow }]} />
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflow: 'hidden',
  },
  glowTop: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    top: -160,
    right: -140,
    opacity: 0.9,
  },
  glowBottom: {
    position: 'absolute',
    width: 360,
    height: 360,
    borderRadius: 180,
    bottom: -170,
    left: -150,
    opacity: 0.6,
  },
  content: {
    flex: 1,
  },
});
