import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

import type { Theme } from '../data';
import { colors, fonts, radius } from '../theme';
import { PressableScale } from './PressableScale';

interface Props {
  theme: Theme;
  selected: boolean;
  color: string;
  onToggle: () => void;
  index: number;
}

export function ThemeTile({ theme, selected, color, onToggle, index }: Props) {
  // Petit « pop » quand l'état change.
  const pop = useSharedValue(1);
  useEffect(() => {
    pop.value = withSequence(withSpring(1.06, { damping: 8, stiffness: 500 }), withSpring(1, { damping: 10 }));
  }, [selected, pop]);
  const popStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));

  const fg = selected ? colors.ink : colors.white;

  return (
    <Animated.View entering={FadeInDown.delay(60 + index * 50).springify().damping(16)} style={styles.cell}>
      <PressableScale
        onPress={onToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={theme.name}
      >
        <Animated.View
          style={[
            styles.tile,
            selected ? { backgroundColor: color, borderColor: color } : styles.tileOff,
            popStyle,
          ]}
        >
          <View style={styles.topRow}>
            <View style={[styles.icon, { backgroundColor: selected ? colors.ink : colors.bgAlt }]}>
              <Ionicons
                name={theme.icon as keyof typeof Ionicons.glyphMap}
                size={20}
                color={selected ? color : colors.textMuted}
              />
            </View>
            <View style={[styles.check, selected ? { backgroundColor: colors.ink, borderColor: colors.ink } : null]}>
              {selected && <Ionicons name="checkmark" size={16} color={color} />}
            </View>
          </View>
          <View>
            <Text style={[styles.name, { color: fg }]} numberOfLines={3}>
              {theme.name}
            </Text>
            <Text
              style={[styles.description, { color: selected ? 'rgba(16,16,20,0.65)' : colors.textDim }]}
              numberOfLines={3}
            >
              {theme.description}
            </Text>
          </View>
        </Animated.View>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: '50%',
    padding: 6,
  },
  tile: {
    borderRadius: radius.md,
    borderWidth: 2,
    padding: 14,
    minHeight: 138,
    justifyContent: 'space-between',
  },
  tileOff: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  icon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.textDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontFamily: fonts.displaySemi,
    fontSize: 18,
    lineHeight: 22,
    marginTop: 12,
  },
  description: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
  },
});
