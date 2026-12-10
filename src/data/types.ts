export type Level = 'soft' | 'medium' | 'spicy';

export type UniverseId = string;

export interface Question {
  /** Identifiant unique et stable, ex. "famille-education-soft-1". */
  id: string;
  text: string;
  universe: UniverseId;
  /** Identifiant du thème, unique dans l'univers. */
  theme: string;
  level: Level;
}

export interface Theme {
  id: string;
  name: string;
  /** Micro-phrase affichée sous le nom : le genre de questions du thème. */
  description: string;
  /** Nom d'icône Ionicons. */
  icon: string;
  questions: Question[];
}

export interface Universe {
  id: UniverseId;
  name: string;
  tagline: string;
  color: string;
  /** Nom d'icône Ionicons. */
  icon: string;
  themes: Theme[];
}

/** Format de saisie du contenu : les questions sont rangées par niveau. */
export interface ThemeSource {
  id: string;
  name: string;
  description: string;
  icon: string;
  soft: string[];
  medium: string[];
  spicy: string[];
}

export interface UniverseSource extends Omit<Universe, 'themes'> {
  themes: ThemeSource[];
}
