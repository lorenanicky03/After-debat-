import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';

import { GameButton } from '../components/GameButton';
import { LevelBadge } from '../components/LevelBadge';
import { Logo } from '../components/Logo';
import { Screen } from '../components/Screen';
import { UniverseCard } from '../components/UniverseCard';
import { LEVELS, TOTAL_QUESTIONS, UNIVERSES } from '../data';
import { useGame } from '../game/GameContext';
import { colors, fonts } from '../theme';

export default function Home() {
  const { selectUniverse } = useGame();

  const openUniverse = (id: string) => {
    selectUniverse(id);
    router.push('/themes');
  };

  return (
    <Screen
      footer={
        <Animated.View entering={FadeInDown.delay(450).springify().damping(16)}>
          <GameButton
            label="Lancer une partie"
            icon="play"
            color={colors.yellow}
            onPress={() => router.push('/univers')}
          />
        </Animated.View>
      }
    >
      <Animated.View entering={ZoomIn.springify().damping(12)} style={styles.logo}>
        <Logo />
      </Animated.View>

      <Animated.View entering={FadeIn.delay(150)}>
        <Text style={styles.slogan}>
          Une question. Des opinions.{'\n'}
          <Text style={{ color: colors.pink }}>Aucun tabou.</Text>
        </Text>
        <Text style={styles.pitch}>
          Pose le téléphone au milieu de la table, tire une carte, lis-la à voix haute… et que le
          débat commence !
        </Text>
      </Animated.View>

      <Animated.View entering={FadeIn.delay(250)} style={styles.levels}>
        {LEVELS.map((l) => (
          <LevelBadge key={l} level={l} size="sm" />
        ))}
        <Text style={styles.levelsText}>· {TOTAL_QUESTIONS} questions</Text>
      </Animated.View>

      <Text style={styles.section}>Choisis ton univers</Text>
      <View style={styles.list}>
        {UNIVERSES.map((u, i) => (
          <UniverseCard key={u.id} universe={u} index={i} onPress={() => openUniverse(u.id)} />
        ))}
      </View>

      <Text style={styles.rules}>Pas de points. Pas de gagnant. Pas de mauvaise réponse.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logo: {
    marginTop: 20,
    marginBottom: 26,
  },
  slogan: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 28,
    color: colors.white,
    textAlign: 'center',
  },
  pitch: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 23,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 8,
  },
  levels: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,
    flexWrap: 'wrap',
  },
  levelsText: {
    fontFamily: fonts.bodyBold,
    color: colors.textDim,
    fontSize: 13,
  },
  section: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.white,
    marginTop: 30,
    marginBottom: 14,
  },
  list: {
    gap: 16,
  },
  rules: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.textDim,
    textAlign: 'center',
    marginTop: 26,
  },
});
