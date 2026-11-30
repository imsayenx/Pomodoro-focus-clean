import { useEffect, useRef, useState } from 'react';
import { Animated, LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ALL_TIMER_MODES, TimerMode } from '../../domain/entities/TimerMode';
import { MODE_PRESENTATION } from '../mappers/modePresentation';
import { COLORS, MODE_PALETTES, RADIUS } from '../theme/theme';

interface ModeSelectorProps {
  readonly activeMode: TimerMode;
  readonly onSelect: (mode: TimerMode) => void;
}

const PADDING = 4;

export function ModeSelector({ activeMode, onSelect }: ModeSelectorProps) {
  const [segmentWidth, setSegmentWidth] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;
  const activeIndex = ALL_TIMER_MODES.indexOf(activeMode);

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: activeIndex * segmentWidth,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();
  }, [activeIndex, segmentWidth, translateX]);

  const handleLayout = (event: LayoutChangeEvent) => {
    setSegmentWidth((event.nativeEvent.layout.width - PADDING * 2) / ALL_TIMER_MODES.length);
  };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {segmentWidth > 0 && (
        <Animated.View
          style={[
            styles.indicator,
            {
              width: segmentWidth,
              backgroundColor: MODE_PALETTES[activeMode].accent,
              transform: [{ translateX }],
            },
          ]}
        />
      )}
      {ALL_TIMER_MODES.map((mode) => {
        const isActive = mode === activeMode;
        const presentation = MODE_PRESENTATION[mode];
        return (
          <Pressable
            key={mode}
            style={styles.segment}
            onPress={() => onSelect(mode)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={presentation.label}
          >
            <Ionicons name={presentation.icon} size={15} color={isActive ? '#1A1A1A' : COLORS.textMuted} />
            <Text style={[styles.label, isActive && styles.labelActive]}>{presentation.shortLabel}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: PADDING,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  indicator: {
    position: 'absolute',
    top: PADDING,
    bottom: PADDING,
    left: PADDING,
    borderRadius: RADIUS.pill,
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  labelActive: {
    color: '#1A1A1A',
    fontWeight: '700',
  },
});
