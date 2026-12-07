import type { Question, Universe } from '../data';

export const COUNT_PRESETS = [5, 10, 15, 20] as const;

/** Mélange de Fisher-Yates : renvoie une nouvelle liste, l'originale est intacte. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Toutes les questions des thèmes sélectionnés, sans doublon. */
export function poolFor(universe: Universe, themeIds: readonly string[]): Question[] {
  const wanted = new Set(themeIds);
  const seen = new Set<string>();
  const pool: Question[] = [];
  for (const theme of universe.themes) {
    if (!wanted.has(theme.id)) continue;
    for (const q of theme.questions) {
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      pool.push(q);
    }
  }
  return pool;
}

/**
 * Tire `count` questions au hasard, une seule fois chacune.
 * L'ordre renvoyé est figé pour toute la partie.
 */
export function drawDeck(
  universe: Universe,
  themeIds: readonly string[],
  count: number,
  random?: () => number,
): Question[] {
  const pool = poolFor(universe, themeIds);
  const n = Math.max(0, Math.min(Math.floor(count), pool.length));
  return shuffle(pool, random).slice(0, n);
}
