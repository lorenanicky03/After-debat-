import { Ionicons } from '@expo/vector-icons';
import { Redirect, router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { GameButton } from '../components/GameButton';
import { PressableScale } from '../components/PressableScale';
import { Screen } from '../components/Screen';
import { ThemeTile } from '../components/ThemeTile';
import { TopBar } from '../components/TopBar';
import { poolFor } from '../game/deck';
import { useGame } from '../game/GameContext';
import { colors, fonts, radius } from '../theme';

export default function ThemesScreen() {
  const { universe, themeIds, setThemeIds } = useGame();
  if (!universe) return <Redirect href="/" />;

  const allIds = universe.themes.map((t) => t.id);
  const allSelected = themeIds.length === allIds.length;
  const available = poolFor(universe, themeIds).length;

  const toggle = (id: string) =>
    setThemeIds(themeIds.includes(id) ? themeIds.filter((t) => t !== id) : [...themeIds, id]);

  return (
    <Screen
      accent={universe.color}
      footer={
        <GameButton
          label={themeIds.length === 0 ? 'Choisis au moins un thème' : 'Continuer'}
          iconRight={themeIds.length === 0 ? undefined : 'arrow-forward'}
          color={universe.color}
          disabled={themeIds.length === 0}
          onPress={() => router.push('/partie')}
        />
      }
    >
      <TopBar onBack={() => router.back()} step="ÉTAPE 2 / 3" stepColor={universe.color} />

      <Animated.View entering={FadeInDown.springify().damping(16)}>
        <View style={[styles.universeChip, { backgroundColor: universe.color }]}>
          <Ionicons name={universe.icon as keyof typeof Ionicons.glyphMap} size={14} color={colors.ink} />
          <Text style={styles.universeText}>{universe.name.toUpperCase()}</Text>
        </View>
        <Text style={styles.title}>Choisis tes thèmes</Text>
        <Text style={styles.subtitle}>
          {themeIds.length} thème{themeIds.length > 1 ? 's' : ''} sélectionné{themeIds.length > 1 ? 's' : ''} ·{' '}
          <Text style={{ color: universe.color }}>{available} questions</Text>
        </Text>
      </Animated.View>

      <View style={styles.toolbar}>
        <PressableScale
          onPress={() => setThemeIds(allSelected ? [] : allIds)}
          style={[styles.toolBtn, { borderColor: universe.color }]}
          accessibilityRole="button"
        >
          <Ionicons name={allSelected ? 'close-circle' : 'checkmark-done-circle'} size={18} color={universe.color} />
          <Text style={[styles.toolText, { color: universe.color }]}>
            {allSelected ? 'Tout désélectionner' : 'Tout sélectionner'}
          </Text>
        </PressableScale>
        {!allSelected && themeIds.length > 0 && (
          <PressableScale onPress={() => setThemeIds([])} style={styles.toolBtnGhost} accessibilityRole="button">
            <Text style={styles.toolTextGhost}>Tout désélectionner</Text>
          </PressableScale>
        )}
      </View>

      <View style={styles.grid}>
        {universe.themes.map((t, i) => (
          <ThemeTile
            key={t.id}
            theme={t}
            index={i}
            color={universe.color}
            selected={themeIds.includes(t.id)}
            onToggle={() => toggle(t.id)}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  universeChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
    marginBottom: 10,
  },
  universeText: {
    fontFamily: fonts.bodyBlack,
    fontSize: 12,
    letterSpacing: 1.2,
    color: colors.ink,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 40,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.textMuted,
    marginTop: 4,
  },
  toolbar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 18,
    marginBottom: 10,
  },
  toolBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 2,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  toolText: {
    fontFamily: fonts.bodyBlack,
    fontSize: 14,
  },
  toolBtnGhost: {
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 11,
    backgroundColor: colors.surface,
  },
  toolTextGhost: {
    fontFamily: fonts.bodyBlack,
    fontSize: 14,
    color: colors.textMuted,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
});
