import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Screen } from '../components/Screen';
import { TopBar } from '../components/TopBar';
import { UniverseCard } from '../components/UniverseCard';
import { UNIVERSES } from '../data';
import { useGame } from '../game/GameContext';
import { colors, fonts } from '../theme';

export default function UniverseScreen() {
  const { selectUniverse } = useGame();

  return (
    <Screen accent={colors.blue}>
      <TopBar onBack={() => router.back()} step="ÉTAPE 1 / 3" />
      <Animated.View entering={FadeInDown.springify().damping(16)}>
        <Text style={styles.title}>Avec qui tu joues ?</Text>
        <Text style={styles.subtitle}>Chaque univers a ses propres thèmes et ses propres questions.</Text>
      </Animated.View>
      <View style={styles.list}>
        {UNIVERSES.map((u, i) => (
          <UniverseCard
            key={u.id}
            universe={u}
            index={i}
            onPress={() => {
              selectUniverse(u.id);
              router.push('/themes');
            }}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 42,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textMuted,
    marginTop: 6,
    marginBottom: 24,
  },
  list: {
    gap: 18,
  },
});
