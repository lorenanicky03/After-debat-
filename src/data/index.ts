import { colors } from '../theme';
import { amis } from './content/amis';
import { amoureux } from './content/amoureux';
import { famille } from './content/famille';
import type { Level, Question, Theme, Universe, UniverseSource } from './types';

export * from './types';

/**
 * Pour ajouter un univers : créer un fichier dans ./content puis l'ajouter ici.
 * L'ordre de cette liste est l'ordre d'affichage.
 */
const SOURCES: UniverseSource[] = [famille, amis, amoureux];

export const LEVELS: Level[] = ['soft', 'medium', 'spicy'];

export const LEVEL_META: Record<Level, { label: string; color: string; icon: string }> = {
  soft: { label: 'SOFT', color: colors.green, icon: 'leaf' },
  medium: { label: 'MEDIUM', color: colors.violet, icon: 'flash' },
  spicy: { label: 'SPICY', color: colors.pink, icon: 'flame' },
};

function buildUniverse(source: UniverseSource): Universe {
  return {
    ...source,
    themes: source.themes.map((t): Theme => {
      const questions: Question[] = [];
      for (const level of LEVELS) {
        t[level].forEach((text, i) => {
          questions.push({
            id: `${source.id}-${t.id}-${level}-${i + 1}`,
            text,
            universe: source.id,
            theme: t.id,
            level,
          });
        });
      }
      return { id: t.id, name: t.name, icon: t.icon, questions };
    }),
  };
}

export const UNIVERSES: Universe[] = SOURCES.map(buildUniverse);

export function getUniverse(id: string | undefined): Universe | undefined {
  return UNIVERSES.find((u) => u.id === id);
}

export function getTheme(universe: Universe, themeId: string): Theme | undefined {
  return universe.themes.find((t) => t.id === themeId);
}

export const TOTAL_QUESTIONS = UNIVERSES.reduce(
  (n, u) => n + u.themes.reduce((m, t) => m + t.questions.length, 0),
  0,
);
