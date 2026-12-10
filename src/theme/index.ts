/**
 * AFTER DÉBAT — design tokens.
 * Noir dominant, couleurs vives réservées aux éléments importants.
 */
export const colors = {
  bg: '#101014',
  bgAlt: '#191920',
  surface: '#24242D',
  surfaceHigh: '#2E2E39',
  border: '#34343F',
  white: '#FFFFFF',
  textMuted: '#B9BAC5',
  textDim: '#7C7D8A',

  violet: '#A66BFF',
  pink: '#FF4FA3',
  orange: '#FF914D',
  yellow: '#FFD447',
  blue: '#42BFFF',
  green: '#A5E65A',
  /** Vert de l'univers Famille, distinct du vert citron du niveau SOFT. */
  emerald: '#3BE08C',

  /** Texte posé sur une couleur vive. */
  ink: '#101014',
  danger: '#FF5C6C',
} as const;

export const fonts = {
  display: 'Fredoka_700Bold',
  displaySemi: 'Fredoka_600SemiBold',
  displayMedium: 'Fredoka_500Medium',
  body: 'Nunito_600SemiBold',
  bodyBold: 'Nunito_800ExtraBold',
  bodyBlack: 'Nunito_900Black',
} as const;

export const radius = {
  sm: 12,
  md: 18,
  lg: 26,
  xl: 34,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

/** Ajoute une opacité à une couleur hexadécimale (#RRGGBB). */
export function alpha(hex: string, opacity: number): string {
  const a = Math.round(Math.min(1, Math.max(0, opacity)) * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex}${a}`;
}
