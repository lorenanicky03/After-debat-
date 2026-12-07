import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { LEVEL_META, type Question, type Theme, type Universe } from '../data';
import { alpha, colors, fonts, radius } from '../theme';
import { LevelBadge } from './LevelBadge';

interface Props {
  question: Question;
  universe: Universe;
  theme: Theme | undefined;
}

/** Taille du texte adaptée à la longueur pour rester lisible de loin. */
function questionSize(text: string, compact: boolean, wide: boolean) {
  const len = text.length;
  const base = len < 70 ? 32 : len < 110 ? 28 : len < 150 ? 25 : 22;
  if (wide) return base + 8;
  return compact ? base - 3 : base;
}

/** Typographie française : le « ? » ne doit jamais se retrouver seul en début de ligne. */
function typeset(text: string) {
  return text.replace(/ ([?!:;])/g, '\u00A0$1');
}

export function QuestionCard({
  question,
  universe,
  theme,
  compact = false,
  wide = false,
}: Props & { compact?: boolean; wide?: boolean }) {
  const level = LEVEL_META[question.level];
  const size = questionSize(question.text, compact, wide);

  return (
    <View style={[styles.card, { borderColor: universe.color }]}>
      {/* Bande de couleur du niveau */}
      <View style={[styles.levelStripe, { backgroundColor: level.color }]} />

      <View style={styles.header}>
        <View style={[styles.universeChip, { backgroundColor: universe.color }]}>
          <Ionicons name={universe.icon as keyof typeof Ionicons.glyphMap} size={14} color={colors.ink} />
          <Text style={styles.universeText}>{universe.name.toUpperCase()}</Text>
        </View>
        <LevelBadge level={question.level} />
      </View>

      {theme && (
        <View style={styles.themeRow}>
          <Ionicons name={theme.icon as keyof typeof Ionicons.glyphMap} size={16} color={universe.color} />
          <Text style={[styles.themeText, { color: universe.color }]} numberOfLines={1}>
            {theme.name}
          </Text>
        </View>
      )}

      <View style={styles.body}>
        <Text style={[styles.quote, { color: alpha(level.color, 0.22) }]}>?</Text>
        <Text
          style={[styles.question, { fontSize: size, lineHeight: Math.round(size * 1.22) }]}
          accessibilityRole="text"
        >
          {typeset(question.text)}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={[styles.footerDot, { backgroundColor: universe.color }]} />
        <Text style={styles.footerText}>AFTER DÉBAT</Text>
        <View style={[styles.footerDot, { backgroundColor: level.color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.bgAlt,
    borderRadius: radius.xl,
    borderWidth: 3,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 18,
    overflow: 'hidden',
  },
  levelStripe: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  universeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  universeText: {
    fontFamily: fonts.bodyBlack,
    fontSize: 13,
    letterSpacing: 1.2,
    color: colors.ink,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
  },
  themeText: {
    fontFamily: fonts.bodyBlack,
    fontSize: 15,
    flexShrink: 1,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 16,
  },
  quote: {
    position: 'absolute',
    right: -6,
    bottom: -30,
    fontFamily: fonts.display,
    fontSize: 220,
    lineHeight: 240,
  },
  question: {
    fontFamily: fonts.displaySemi,
    color: colors.white,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  footerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  footerText: {
    fontFamily: fonts.display,
    fontSize: 12,
    letterSpacing: 3,
    color: colors.textDim,
  },
});
