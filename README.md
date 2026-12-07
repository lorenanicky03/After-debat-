# AFTER DÉBAT

> Une question. Des opinions. Aucun tabou.

Jeu de cartes de discussion pour iPhone et Android : on choisit un univers
(Famille, Amis, Amoureux), des thèmes, un nombre de cartes, puis on pose le
téléphone au milieu de la table et on débat. Pas de points, pas de gagnant.

## Lancer l'application

```bash
npm install
npx expo start
```

Puis scanner le QR code avec **Expo Go** (iPhone ou Android), ou appuyer sur `w`
pour la version navigateur.

## Technologies

- Expo SDK 58, React Native, TypeScript
- Expo Router (navigation par fichiers dans `src/app/`)
- React Native Reanimated (animations)
- Polices Fredoka (titres, questions) et Nunito (textes)
- Aucun backend, aucun compte : tout fonctionne en local

## Structure

```
src/
  app/                 Écrans (une route par fichier)
    index.tsx          1. Accueil
    univers.tsx        2. Choix de l'univers
    themes.tsx         3. Choix des thèmes
    partie.tsx         4. Nombre de questions
    jeu.tsx            5. Jeu de cartes
    fin.tsx            6. Fin de partie
  components/          Boutons, cartes, logo, badges, fenêtre de confirmation
  data/
    content/           Les questions, un fichier par univers
    index.ts           Registre des univers et des niveaux
    types.ts           Types Question / Thème / Univers
  game/
    deck.ts            Tirage aléatoire sans doublon
    GameContext.tsx    État de la partie
  theme/index.ts       Palette, polices, arrondis
```

## Modifier le contenu

Les questions sont dans `src/data/content/famille.ts`, `amis.ts` et `amoureux.ts`,
rangées par thème puis par niveau (`soft`, `medium`, `spicy`). Chaque question
reçoit automatiquement un identifiant unique et stable, par exemple
`famille-education-soft-1`.

**Ajouter un univers** : copier un de ces fichiers, changer `id`, `name`,
`color`, `icon` et les thèmes, puis l'ajouter à la liste `SOURCES` dans
`src/data/index.ts`. Il apparaît alors automatiquement partout dans l'application.

Les noms d'icônes sont ceux d'[Ionicons](https://icons.expo.fyi/Index).

## Palette

| Rôle | Couleur |
|---|---|
| Fond | `#101014` / `#191920` / `#24242D` |
| Texte | `#FFFFFF` / `#B9BAC5` |
| Famille | Orange `#FF914D` |
| Amis | Bleu `#42BFFF` |
| Amoureux | Rose `#FF4FA3` |
| SOFT | Vert `#A5E65A` |
| MEDIUM | Violet `#A66BFF` |
| SPICY | Rose `#FF4FA3` |
| Actions principales | Jaune `#FFD447` |
