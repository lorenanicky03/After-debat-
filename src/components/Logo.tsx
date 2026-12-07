import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '../theme';

/**
 * Logo AFTER DÉBAT : une étiquette « AFTER » penchée posée
 * sur un grand « DÉBAT » en forme de bulle de discussion.
 */
export function Logo({ size = 1 }: { size?: number }) {
  return (
    <View style={styles.wrap} accessibilityRole="header" accessibilityLabel="AFTER DÉBAT">
      <View style={[styles.afterTag, { transform: [{ rotate: '-6deg' }, { scale: size }] }]}>
        <Text style={styles.afterText}>AFTER</Text>
      </View>
      <View style={styles.bubbleRow}>
        <View style={[styles.bubble, { paddingHorizontal: 20 * size, paddingVertical: 4 * size }]}>
          <Text style={[styles.debat, { fontSize: 64 * size, lineHeight: 76 * size }]}>
            DÉBAT
          </Text>
          <View style={[styles.dot, { backgroundColor: colors.pink, right: -8 * size, top: -8 * size }]} />
        </View>
        <View style={[styles.tail, { left: 30 * size }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  afterTag: {
    backgroundColor: colors.yellow,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: -12,
    zIndex: 2,
    alignSelf: 'center',
    marginLeft: -90,
  },
  afterText: {
    fontFamily: fonts.display,
    color: colors.ink,
    fontSize: 22,
    letterSpacing: 4,
  },
  bubbleRow: {
    alignItems: 'flex-start',
  },
  bubble: {
    backgroundColor: colors.violet,
    borderRadius: 28,
  },
  debat: {
    fontFamily: fonts.display,
    color: colors.white,
    letterSpacing: 2,
    textShadowColor: 'rgba(16,16,20,0.35)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 0,
  },
  dot: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 4,
    borderColor: colors.bg,
  },
  tail: {
    position: 'absolute',
    bottom: -12,
    width: 0,
    height: 0,
    borderLeftWidth: 0,
    borderRightWidth: 22,
    borderTopWidth: 16,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.violet,
  },
});
