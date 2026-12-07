import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius } from '../theme';
import { PressableScale } from './PressableScale';

interface Props {
  onBack?: () => void;
  backIcon?: keyof typeof Ionicons.glyphMap;
  backLabel?: string;
  /** Petit libellé au-dessus du titre (ex. étape). */
  step?: string;
  stepColor?: string;
  right?: ReactNode;
}

export function TopBar({ onBack, backIcon = 'arrow-back', backLabel = 'Retour', step, stepColor, right }: Props) {
  return (
    <View style={styles.row}>
      {onBack ? (
        <PressableScale
          onPress={onBack}
          style={styles.iconBtn}
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          hitSlop={8}
        >
          <Ionicons name={backIcon} size={24} color={colors.white} />
        </PressableScale>
      ) : (
        <View style={styles.iconSpacer} />
      )}
      {step ? (
        <View style={[styles.step, { borderColor: stepColor ?? colors.border }]}>
          <Text style={[styles.stepText, { color: stepColor ?? colors.textMuted }]}>{step}</Text>
        </View>
      ) : (
        <View />
      )}
      {right ?? <View style={styles.iconSpacer} />}
    </View>
  );
}

export function IconButton({
  icon,
  onPress,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  label: string;
}) {
  return (
    <PressableScale onPress={onPress} style={styles.iconBtn} accessibilityRole="button" accessibilityLabel={label} hitSlop={8}>
      <Ionicons name={icon} size={24} color={colors.white} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    minHeight: 48,
  },
  iconBtn: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSpacer: {
    width: 48,
  },
  step: {
    borderWidth: 2,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  stepText: {
    fontFamily: fonts.bodyBlack,
    fontSize: 13,
    letterSpacing: 1.2,
  },
});
