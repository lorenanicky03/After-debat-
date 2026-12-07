import { Redirect, router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { GameButton } from '../components/GameButton';
import { Screen } from '../components/Screen';
import { useGame } from '../game/GameContext';
import { colors, fonts, radius } from '../theme';

const CONFETTI = [
  { c: colors.pink, x: -120, y: -40, r: '20deg', w: 18, h: 8 },
  { c: colors.yellow, x: 110, y: -60, r: '-30deg', w: 14, h: 14 },
  { c: colors.blue, x: -90, y: 70, r: '45deg', w: 10, h: 22 },
  { c: colors.green, x: 120, y: 60, r: '10deg', w: 20, h: 9 },
  { c: colors.violet, x: 0, y: -100, r: '-15deg', w: 12, h: 12 },
  { c: colors.orange, x: -150, y: 20, r: '60deg', w: 9, h: 18 },
  { c: colors.orange, x: 150, y: -10, r: '-50deg', w: 16, h: 8 },
];

export default function EndScreen() {
  const { universe, deck, startGame } = useGame();
  if (!universe) return <Redirect href="/" />;

  const replay = () => {
    if (startGame()) router.replace('/jeu');
  };

  return (
    <Screen
      scroll={false}
      accent={universe.color}
      contentStyle={styles.center}
      footer={
        <Animated.View entering={FadeInDown.delay(400).springify().damping(16)} style={{ gap: 14 }}>
          <GameButton label="Recommencer une partie" icon="refresh" color={colors.yellow} onPress={replay} />
          <GameButton label="Revenir à l'accueil" icon="home" variant="secondary" onPress={() => router.dismissTo('/')} />
        </Animated.View>
      }
    >
      <View style={styles.burst}>
        {CONFETTI.map((p, i) => (
          <Animated.View
            key={i}
            entering={ZoomIn.delay(150 + i * 50).springify().damping(8)}
            style={[
              styles.confetti,
              {
                backgroundColor: p.c,
                width: p.w,
                height: p.h,
                transform: [{ translateX: p.x }, { translateY: p.y }, { rotate: p.r }],
              },
            ]}
          />
        ))}
        <Animated.View entering={ZoomIn.springify().damping(10)} style={[styles.badge, { backgroundColor: universe.color }]}>
          <Text style={styles.badgeEmoji}>🎉</Text>
        </Animated.View>
      </View>

      <Animated.View entering={FadeInDown.delay(150).springify().damping(16)}>
        <Text style={styles.title}>Et voilà, le débat est terminé !</Text>
        <Text style={styles.subtitle}>
          {deck.length} question{deck.length > 1 ? 's' : ''} débattue{deck.length > 1 ? 's' : ''} en mode{' '}
          <Text style={{ color: universe.color }}>{universe.name}</Text>. Pas de gagnant, pas de perdant :
          juste de belles discussions.
        </Text>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  burst: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  confetti: {
    position: 'absolute',
    borderRadius: 3,
  },
  badge: {
    width: 120,
    height: 120,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
  },
  badgeEmoji: {
    fontSize: 60,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 40,
    color: colors.white,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 17,
    lineHeight: 24,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 8,
  },
});
