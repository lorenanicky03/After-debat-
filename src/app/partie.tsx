import { Ionicons } from '@expo/vector-icons';
import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { GameButton } from '../components/GameButton';
import { PressableScale } from '../components/PressableScale';
import { Screen } from '../components/Screen';
import { TopBar } from '../components/TopBar';
import { COUNT_PRESETS, poolFor } from '../game/deck';
import { useGame } from '../game/GameContext';
import { alpha, colors, fonts, radius } from '../theme';

const PRESET_COLORS = [colors.green, colors.blue, colors.violet, colors.orange];

export default function SetupScreen() {
  const { universe, themeIds, count, setCount, startGame } = useGame();
  const available = universe ? poolFor(universe, themeIds).length : 0;

  const isPreset = (COUNT_PRESETS as readonly number[]).includes(count);
  const [custom, setCustom] = useState(!isPreset);
  const [draft, setDraft] = useState(String(count));

  if (!universe || themeIds.length === 0) return <Redirect href="/" />;

  const value = custom ? parseInt(draft, 10) : count;
  const valid = Number.isFinite(value) && value >= 1 && value <= available;
  let error: string | null = null;
  if (!Number.isFinite(value) || value < 1) error = 'Choisis au moins 1 question.';
  else if (value > available)
    error = 'Pas assez de questions avec ces thèmes. Ajoute des thèmes ou baisse le nombre.';

  const choosePreset = (n: number) => {
    setCustom(false);
    setCount(n);
    setDraft(String(n));
  };

  const step = (delta: number) => {
    const base = Number.isFinite(value) ? value : 0;
    const next = Math.max(1, Math.min(available, base + delta));
    setDraft(String(next));
    setCount(next);
  };

  const launch = () => {
    if (!valid) return;
    if (startGame(value)) router.push('/jeu');
  };

  return (
    <Screen
      accent={universe.color}
      footer={
        <GameButton
          label={valid ? `Lancer la partie · ${value} cartes` : 'Lancer la partie'}
          icon="play"
          color={colors.yellow}
          disabled={!valid}
          onPress={launch}
        />
      }
    >
      <TopBar onBack={() => router.back()} step="ÉTAPE 3 / 3" stepColor={universe.color} />

      <Animated.View entering={FadeInDown.springify().damping(16)}>
        <Text style={styles.title}>Combien de cartes ?</Text>
        <Text style={styles.subtitle}>
          <Text style={{ color: universe.color }}>
            {themeIds.length} thème{themeIds.length > 1 ? 's' : ''}
          </Text>{' '}
          sélectionné{themeIds.length > 1 ? 's' : ''}.
        </Text>
      </Animated.View>

      <View style={styles.grid}>
        {COUNT_PRESETS.map((n, i) => {
          const selected = !custom && count === n;
          const disabled = n > available;
          const c = PRESET_COLORS[i % PRESET_COLORS.length];
          return (
            <Animated.View
              key={n}
              entering={FadeInDown.delay(80 + i * 60).springify().damping(16)}
              style={styles.cell}
            >
              <PressableScale
                onPress={() => choosePreset(n)}
                disabled={disabled}
                accessibilityRole="radio"
                accessibilityState={{ selected, disabled }}
                accessibilityLabel={`${n} questions`}
                style={[
                  styles.preset,
                  selected ? { backgroundColor: c, borderColor: c } : { borderColor: alpha(c, 0.5) },
                ]}
              >
                <Text style={[styles.presetNum, { color: selected ? colors.ink : c }]}>{n}</Text>
                <Text style={[styles.presetLabel, { color: selected ? colors.ink : colors.textMuted }]}>
                  {disabled ? 'indisponible' : 'questions'}
                </Text>
              </PressableScale>
            </Animated.View>
          );
        })}
      </View>

      <Animated.View entering={FadeInDown.delay(340).springify().damping(16)}>
        <PressableScale
          onPress={() => {
            setCustom(true);
            setDraft(String(Math.min(count, available)));
          }}
          accessibilityRole="radio"
          accessibilityState={{ selected: custom }}
          pressedScale={0.98}
          style={[styles.customBox, custom && { borderColor: colors.yellow }]}
        >
          <View style={styles.customHeader}>
            <Ionicons name="options" size={20} color={custom ? colors.yellow : colors.textMuted} />
            <Text style={[styles.customTitle, custom && { color: colors.yellow }]}>Nombre personnalisé</Text>
          </View>
          {custom && (
            <View style={styles.stepper}>
              <PressableScale onPress={() => step(-1)} style={styles.stepBtn} accessibilityLabel="Moins une question">
                <Ionicons name="remove" size={28} color={colors.ink} />
              </PressableScale>
              <TextInput
                value={draft}
                onChangeText={(t) => {
                  const clean = t.replace(/[^0-9]/g, '').slice(0, 3);
                  setDraft(clean);
                  const n = parseInt(clean, 10);
                  if (Number.isFinite(n)) setCount(n);
                }}
                keyboardType="number-pad"
                inputMode="numeric"
                maxLength={3}
                style={styles.input}
                accessibilityLabel="Nombre de questions"
                selectTextOnFocus
              />
              <PressableScale onPress={() => step(1)} style={styles.stepBtn} accessibilityLabel="Une question de plus">
                <Ionicons name="add" size={28} color={colors.ink} />
              </PressableScale>
            </View>
          )}
        </PressableScale>
      </Animated.View>

      {error && (
        <Animated.View entering={FadeInDown.springify()} style={styles.error}>
          <Ionicons name="alert-circle" size={20} color={colors.orange} />
          <Text style={styles.errorText}>{error}</Text>
        </Animated.View>
      )}

      <Text style={styles.hint}>Les cartes sont mélangées au hasard, sans jamais se répéter.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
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
    marginBottom: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  cell: {
    width: '50%',
    padding: 6,
  },
  preset: {
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderRadius: radius.lg,
    paddingVertical: 18,
    alignItems: 'center',
  },
  presetNum: {
    fontFamily: fonts.display,
    fontSize: 48,
    lineHeight: 56,
  },
  presetLabel: {
    fontFamily: fonts.bodyBlack,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  customBox: {
    marginTop: 12,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: 18,
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  customTitle: {
    fontFamily: fonts.displaySemi,
    fontSize: 19,
    color: colors.white,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginTop: 16,
  },
  stepBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    width: 110,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.bg,
    color: colors.white,
    fontFamily: fonts.display,
    fontSize: 36,
    textAlign: 'center',
  },
  error: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    padding: 12,
    borderRadius: radius.md,
    backgroundColor: alpha(colors.orange, 0.12),
  },
  errorText: {
    flex: 1,
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.orange,
  },
  hint: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.textDim,
    textAlign: 'center',
    marginTop: 18,
  },
});
