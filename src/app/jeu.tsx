import { Ionicons } from '@expo/vector-icons';
import { Redirect, router, usePreventRemove } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ConfirmDialog } from '../components/ConfirmDialog';
import { GameButton } from '../components/GameButton';
import { PressableScale } from '../components/PressableScale';
import { QuestionCard } from '../components/QuestionCard';
import { getTheme } from '../data';
import { useGame } from '../game/GameContext';
import { colors, fonts, radius } from '../theme';

const OUT_MS = 170;

export default function GameScreen() {
  const { universe, deck, index, goTo } = useGame();
  const { width, height } = useWindowDimensions();
  const [confirmExit, setConfirmExit] = useState(false);
  /** Destination une fois la sortie autorisée (lève le blocage avant de naviguer). */
  const [exitTo, setExitTo] = useState<'fin' | 'home' | null>(null);
  const busy = useRef(false);
  const direction = useRef<1 | -1 | 0>(0);

  // Animation de la carte.
  const tx = useSharedValue(0);
  const ty = useSharedValue(height * 0.6);
  const rot = useSharedValue(-14);
  const op = useSharedValue(0);
  const stackOp = useSharedValue(0);

  // Distribution de la première carte au lancement de la partie.
  useEffect(() => {
    ty.value = withTiming(0, { duration: 520, easing: Easing.out(Easing.back(1.15)) });
    rot.value = withTiming(0, { duration: 560, easing: Easing.out(Easing.back(1.4)) });
    op.value = withTiming(1, { duration: 220 });
    stackOp.value = withDelay(250, withTiming(1, { duration: 300 }));
  }, [ty, rot, op, stackOp]);

  // Entrée de la nouvelle carte, du côté opposé à la sortie.
  useEffect(() => {
    const dir = direction.current;
    if (dir === 0) return;
    const from = dir * Math.min(width, 520) * 0.8;
    tx.value = withSequence(withTiming(from, { duration: 0 }), withTiming(0, { duration: 300, easing: Easing.out(Easing.back(1.1)) }));
    rot.value = withSequence(withTiming(dir * 8, { duration: 0 }), withTiming(0, { duration: 340, easing: Easing.out(Easing.back(1.5)) }));
    op.value = withSequence(withTiming(0, { duration: 0 }), withTiming(1, { duration: 160 }));
    direction.current = 0;
    busy.current = false;
  }, [index, width, tx, rot, op]);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: op.value,
    transform: [{ translateX: tx.value }, { translateY: ty.value }, { rotate: `${rot.value}deg` }],
  }));
  const stackStyle = useAnimatedStyle(() => ({ opacity: stackOp.value }));

  // Empêche une sortie accidentelle (bouton retour Android, geste, navigateur).
  usePreventRemove(deck.length > 0 && exitTo === null, () => setConfirmExit(true));

  useEffect(() => {
    if (exitTo === 'fin') router.replace('/fin');
    else if (exitTo === 'home') router.dismissTo('/');
  }, [exitTo]);

  if (!universe) return <Redirect href="/" />;
  if (deck.length === 0) return <View style={styles.root} />;

  const question = deck[index];
  const theme = getTheme(universe, question.theme);
  const isLast = index === deck.length - 1;
  const compact = height < 700 || width < 360;
  const wide = width >= 600 && height >= 800;

  const move = (dir: 1 | -1) => {
    if (busy.current) return;
    const target = index + dir;
    if (target < 0) return;
    if (target >= deck.length) {
      setExitTo('fin');
      return;
    }
    busy.current = true;
    direction.current = dir;
    const out = -dir * Math.min(width, 520) * 0.8;
    tx.value = withTiming(out, { duration: OUT_MS, easing: Easing.in(Easing.quad) });
    rot.value = withTiming(-dir * 10, { duration: OUT_MS });
    op.value = withTiming(0, { duration: OUT_MS });
    setTimeout(() => goTo(target), OUT_MS);
  };

  const quit = () => {
    setConfirmExit(false);
    setExitTo('home');
  };

  const progress = (index + 1) / deck.length;

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.container}>
        {/* Barre du haut : quitter + progression */}
        <View style={styles.top}>
          <PressableScale
            onPress={() => setConfirmExit(true)}
            style={styles.closeBtn}
            accessibilityRole="button"
            accessibilityLabel="Quitter la partie"
            hitSlop={8}
          >
            <Ionicons name="close" size={26} color={colors.white} />
          </PressableScale>
          <View style={styles.progressWrap}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: universe.color }]} />
            </View>
          </View>
          <View style={[styles.counter, { borderColor: universe.color }]} accessibilityLabel={`Question ${index + 1} sur ${deck.length}`}>
            <Text style={styles.counterText}>
              <Text style={{ color: universe.color }}>{index + 1}</Text> / {deck.length}
            </Text>
          </View>
        </View>

        {/* Pile de cartes */}
        <View style={styles.deckArea}>
          {index < deck.length - 1 && (
            <Animated.View
              style={[styles.stackCard, styles.stack2, { backgroundColor: colors.surface }, stackStyle]}
            />
          )}
          {index < deck.length - 2 && (
            <Animated.View
              style={[styles.stackCard, styles.stack3, { backgroundColor: colors.surfaceHigh }, stackStyle]}
            />
          )}
          <Animated.View style={[styles.cardWrap, cardStyle]}>
            <QuestionCard question={question} universe={universe} theme={theme} compact={compact} wide={wide} />
          </Animated.View>
        </View>

        {/* Navigation */}
        <View style={styles.nav}>
          <PressableScale
            onPress={() => move(-1)}
            disabled={index === 0}
            style={styles.prevBtn}
            accessibilityRole="button"
            accessibilityLabel="Question précédente"
          >
            <Ionicons name="arrow-back" size={28} color={colors.white} />
          </PressableScale>
          <View style={{ flex: 1 }}>
            <GameButton
              label={isLast ? 'Terminer' : width < 360 ? 'Suivante' : 'Question suivante'}
              iconRight={isLast ? 'flag' : 'arrow-forward'}
              color={isLast ? colors.green : colors.yellow}
              onPress={() => move(1)}
            />
          </View>
        </View>
      </View>

      <ConfirmDialog
        visible={confirmExit}
        title="Quitter la partie ?"
        message="Le débat en cours sera perdu. Vous pourrez relancer une nouvelle partie quand vous voulez."
        cancelLabel="Continuer à jouer"
        confirmLabel="Quitter"
        onCancel={() => setConfirmExit(false)}
        onConfirm={quit}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 12,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  closeBtn: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressWrap: {
    flex: 1,
  },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  counter: {
    borderWidth: 2,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minWidth: 76,
    alignItems: 'center',
  },
  counterText: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.white,
  },
  deckArea: {
    flex: 1,
    marginTop: 18,
    marginBottom: 22,
  },
  cardWrap: {
    flex: 1,
  },
  stackCard: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: radius.xl,
  },
  stack2: {
    transform: [{ rotate: '3deg' }, { translateX: 6 }, { translateY: 8 }],
  },
  stack3: {
    transform: [{ rotate: '-3deg' }, { translateX: -6 }, { translateY: 10 }],
    zIndex: -1,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  prevBtn: {
    width: 62,
    height: 62,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
