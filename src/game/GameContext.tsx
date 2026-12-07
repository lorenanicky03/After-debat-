import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { getUniverse, type Question, type Universe } from '../data';
import { drawDeck } from './deck';

interface GameState {
  universeId: string | null;
  themeIds: string[];
  count: number;
  deck: Question[];
  index: number;
}

interface GameApi extends GameState {
  universe: Universe | undefined;
  selectUniverse: (id: string) => void;
  setThemeIds: (ids: string[]) => void;
  setCount: (n: number) => void;
  /** Tire un nouveau paquet avec les réglages courants. Renvoie false si rien à jouer. */
  startGame: (count?: number) => boolean;
  goTo: (index: number) => void;
  reset: () => void;
}

const initial: GameState = { universeId: null, themeIds: [], count: 10, deck: [], index: 0 };

const GameContext = createContext<GameApi | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(initial);

  const selectUniverse = useCallback((id: string) => {
    setState((s) => {
      if (s.universeId === id) return s;
      const u = getUniverse(id);
      // Par défaut, tous les thèmes de l'univers sont cochés.
      return { ...initial, count: s.count, universeId: id, themeIds: u ? u.themes.map((t) => t.id) : [] };
    });
  }, []);

  const setThemeIds = useCallback((ids: string[]) => setState((s) => ({ ...s, themeIds: ids })), []);
  const setCount = useCallback((n: number) => setState((s) => ({ ...s, count: n })), []);

  const startGame = useCallback(
    (count?: number) => {
      const u = getUniverse(state.universeId ?? undefined);
      if (!u) return false;
      const n = count ?? state.count;
      const deck = drawDeck(u, state.themeIds, n);
      if (deck.length === 0) return false;
      setState((s) => ({ ...s, count: n, deck, index: 0 }));
      return true;
    },
    [state.universeId, state.themeIds, state.count],
  );

  const goTo = useCallback(
    (index: number) =>
      setState((s) => ({ ...s, index: Math.max(0, Math.min(index, s.deck.length - 1)) })),
    [],
  );

  const reset = useCallback(() => setState(initial), []);

  const value = useMemo<GameApi>(
    () => ({
      ...state,
      universe: getUniverse(state.universeId ?? undefined),
      selectUniverse,
      setThemeIds,
      setCount,
      startGame,
      goTo,
      reset,
    }),
    [state, selectUniverse, setThemeIds, setCount, startGame, goTo, reset],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameApi {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame doit être utilisé dans <GameProvider>');
  return ctx;
}
