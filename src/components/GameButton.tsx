import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, fonts, radius } from '../theme';
import { PressableScale } from './PressableScale';

type Variant = 'primary' | 'secondary' | 'ghost';

interface Props {
  label: string;
  onPress: () => void;
  variant?: Variant;
  /** Couleur de fond du bouton principal. */
  color?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  iconRight?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  size?: 'md' | 'lg';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/**
 * Gros bouton « de jeu » : couleur pleine + ombre portée décalée
 * qui donne un léger relief.
 */
export function GameButton({
  label,
  onPress,
  variant = 'primary',
  color = colors.yellow,
  icon,
  iconRight,
  disabled,
  size = 'lg',
  style,
  accessibilityLabel,
}: Props) {
  const isPrimary = variant === 'primary';
  const bg = isPrimary ? color : variant === 'secondary' ? colors.surface : 'transparent';
  const fg = isPrimary ? colors.ink : colors.white;
  const height = size === 'lg' ? 62 : 52;

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={[{ alignSelf: 'stretch' }, style]}
    >
      {isPrimary && <View style={[styles.shadow, { height, borderRadius: radius.lg }]} />}
      <View
        style={[
          styles.body,
          { backgroundColor: bg, height, borderRadius: radius.lg },
          variant === 'secondary' && styles.secondary,
          variant === 'ghost' && styles.ghost,
        ]}
      >
        {icon && <Ionicons name={icon} size={size === 'lg' ? 22 : 20} color={fg} />}
        <Text style={[styles.label, { color: fg, fontSize: size === 'lg' ? 20 : 17 }]} numberOfLines={1}>
          {label}
        </Text>
        {iconRight && <Ionicons name={iconRight} size={size === 'lg' ? 22 : 20} color={fg} />}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  shadow: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 5,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 22,
  },
  secondary: {
    borderWidth: 2,
    borderColor: colors.border,
  },
  ghost: {
    borderWidth: 2,
    borderColor: colors.surface,
  },
  label: {
    fontFamily: fonts.display,
    letterSpacing: 0.3,
  },
});
