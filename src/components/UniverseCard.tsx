import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import type { Universe } from '../data';
import { alpha, colors, fonts, radius } from '../theme';
import { PressableScale } from './PressableScale';

interface Props {
  universe: Universe;
  onPress: () => void;
  index?: number;
  compact?: boolean;
}

export function UniverseCard({ universe, onPress, index = 0, compact }: Props) {
  const total = universe.themes.reduce((n, t) => n + t.questions.length, 0);
  return (
    <Animated.View entering={FadeInDown.delay(120 + index * 90).springify().damping(16)}>
      <PressableScale
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Univers ${universe.name}`}
        pressedScale={0.97}
      >
        <View style={[styles.shadow, { backgroundColor: alpha(universe.color, 0.35) }]} />
        <View style={[styles.card, { backgroundColor: universe.color }, compact && styles.compact]}>
          <View style={[styles.iconWrap, compact && styles.iconWrapCompact]}>
            <Ionicons
              name={universe.icon as keyof typeof Ionicons.glyphMap}
              size={compact ? 26 : 32}
              color={universe.color}
            />
          </View>
          <View style={styles.texts}>
            <Text style={[styles.name, compact && { fontSize: 24 }]}>{universe.name.toUpperCase()}</Text>
            <Text style={styles.tagline} numberOfLines={2}>
              {universe.tagline}
            </Text>
            {!compact && (
              <Text style={styles.meta}>
                {universe.themes.length} thèmes · {total} questions
              </Text>
            )}
          </View>
          <View style={styles.arrow}>
            <Ionicons name="arrow-forward" size={22} color={colors.white} />
          </View>
        </View>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    position: 'absolute',
    left: 6,
    right: -6,
    top: 6,
    bottom: -6,
    borderRadius: radius.lg,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: radius.lg,
    padding: 18,
    minHeight: 112,
  },
  compact: {
    minHeight: 84,
    padding: 14,
  },
  iconWrap: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-6deg' }],
  },
  iconWrapCompact: {
    width: 50,
    height: 50,
    borderRadius: 16,
  },
  texts: {
    flex: 1,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.ink,
    letterSpacing: 1,
  },
  tagline: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: alpha(colors.ink, 0.78),
    marginTop: 2,
  },
  meta: {
    fontFamily: fonts.bodyBlack,
    fontSize: 12,
    color: alpha(colors.ink, 0.6),
    marginTop: 6,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  arrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
