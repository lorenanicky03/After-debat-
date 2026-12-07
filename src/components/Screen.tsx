import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../theme';

interface Props {
  children: ReactNode;
  /** Zone fixe en bas d'écran (bouton d'action principal). */
  footer?: ReactNode;
  scroll?: boolean;
  /** Couleur d'accent des formes décoratives du fond. */
  accent?: string;
  contentStyle?: StyleProp<ViewStyle>;
}

/** Conteneur d'écran : fond noir, quelques formes colorées discrètes, largeur limitée. */
export function Screen({ children, footer, scroll = true, accent = colors.violet, contentStyle }: Props) {
  const content = <View style={[styles.inner, contentStyle]}>{children}</View>;
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View style={[styles.blob, { backgroundColor: accent, top: -120, right: -100 }]} />
        <View style={[styles.blobSmall, { backgroundColor: colors.yellow, bottom: 140, left: -50 }]} />
      </View>
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {content}
        </ScrollView>
      ) : (
        <View style={styles.scroll}>{content}</View>
      )}
      {footer && <View style={styles.footer}>{footer}</View>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    opacity: 0.12,
  },
  blobSmall: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0.06,
  },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
  },
  inner: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  footer: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: colors.bg,
  },
});
