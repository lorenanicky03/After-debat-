import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { LEVEL_META, type Level } from '../data';
import { colors, fonts, radius } from '../theme';

export function LevelBadge({ level, size = 'md' }: { level: Level; size?: 'sm' | 'md' }) {
  const meta = LEVEL_META[level];
  const small = size === 'sm';
  return (
    <View
      style={[styles.badge, { backgroundColor: meta.color }, small && styles.small]}
      accessibilityLabel={`Niveau ${meta.label}`}
    >
      <Ionicons name={meta.icon as keyof typeof Ionicons.glyphMap} size={small ? 12 : 15} color={colors.ink} />
      <Text style={[styles.text, small && { fontSize: 11 }]}>{meta.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  text: {
    fontFamily: fonts.bodyBlack,
    color: colors.ink,
    fontSize: 13,
    letterSpacing: 1.2,
  },
});
