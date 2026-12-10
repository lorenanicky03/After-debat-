// Vérifie la banque de questions (src/data/content/*.ts) :
//  - chaque thème a exactement QUESTIONS_PAR_NIVEAU questions en soft, medium et spicy
//  - chaque question est non vide et se termine par « ? »
//  - aucune question en double (même texte, à la casse, aux accents et à la ponctuation près)
//  - avertissement (sans échec) pour les questions très proches dans un même univers
//
// Usage : node scripts/check-questions.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const QUESTIONS_PAR_NIVEAU = 10;
const NIVEAUX = ['soft', 'medium', 'spicy'];
const SEUIL_PROCHE = 0.8;

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'content');
const ci = !!process.env.GITHUB_ACTIONS;
const erreurs = [];
const avertissements = [];
const erreur = (msg) => erreurs.push(msg);
const avertir = (msg) => avertissements.push(msg);

/** Lit un fichier d'univers et renvoie ses thèmes avec leurs questions par niveau. */
function lireUnivers(fichier) {
  const lignes = readFileSync(join(dir, fichier), 'utf8').split(/\r?\n/);
  const themes = [];
  let theme = null;
  let niveau = null;
  lignes.forEach((ligne, i) => {
    const t = ligne.trim();
    let m;
    if ((m = t.match(/^id: ['"](.+)['"],$/)) && ligne.startsWith('      ')) {
      theme = { id: m[1], ligne: i + 1, soft: [], medium: [], spicy: [] };
      themes.push(theme);
    } else if ((m = t.match(/^(soft|medium|spicy): \[$/))) {
      niveau = m[1];
    } else if (t === '],') {
      niveau = null;
    } else if (niveau && t.startsWith('"')) {
      const texte = JSON.parse(t.replace(/,$/, ''));
      theme[niveau].push({ texte, ligne: i + 1 });
    }
  });
  return themes;
}

const normaliser = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

const MOTS_VIDES = new Set(
  'le la les l un une des de du d et ou a au aux en est il elle ils elles on se s ce cet cette ces son sa ses leur leurs nous vous que qu qui ne n pas plus pour par sur dans avec sans meme faut t y tout toute tous toutes doit doivent peut peuvent devrait devraient etre avoir faire'.split(' '),
);
const motsCles = (s) => new Set(normaliser(s).split(' ').filter((w) => w.length > 1 && !MOTS_VIDES.has(w)));

const fichiers = readdirSync(dir).filter((f) => f.endsWith('.ts')).sort();
const vus = new Map();
let total = 0;

for (const fichier of fichiers) {
  const themes = lireUnivers(fichier);
  if (themes.length === 0) erreur(`${fichier} : aucun thème trouvé`);
  const questionsUnivers = [];

  for (const theme of themes) {
    for (const niveau of NIVEAUX) {
      const qs = theme[niveau];
      if (qs.length !== QUESTIONS_PAR_NIVEAU)
        erreur(`${fichier}:${theme.ligne} thème « ${theme.id} » : ${qs.length} questions ${niveau.toUpperCase()} (attendu ${QUESTIONS_PAR_NIVEAU})`);
      for (const q of qs) {
        total++;
        const ou = `${fichier}:${q.ligne} (${theme.id}, ${niveau.toUpperCase()})`;
        if (!q.texte.trim()) erreur(`${ou} : question vide`);
        else if (!q.texte.trim().endsWith('?')) erreur(`${ou} : la question ne se termine pas par « ? »`);
        const cle = normaliser(q.texte);
        if (vus.has(cle)) erreur(`${ou} : doublon de ${vus.get(cle)} — « ${q.texte} »`);
        else vus.set(cle, ou);
        questionsUnivers.push({ ...q, ou, mots: motsCles(q.texte) });
      }
    }
  }

  // Questions très proches dans un même univers : elles peuvent tomber dans la même partie.
  for (let i = 0; i < questionsUnivers.length; i++)
    for (let j = i + 1; j < questionsUnivers.length; j++) {
      const a = questionsUnivers[i].mots;
      const b = questionsUnivers[j].mots;
      const communs = [...a].filter((w) => b.has(w)).length;
      if (communs >= 4 && communs / Math.min(a.size, b.size) >= SEUIL_PROCHE)
        avertir(`${questionsUnivers[i].ou} et ${questionsUnivers[j].ou} sont très proches :\n    « ${questionsUnivers[i].texte} »\n    « ${questionsUnivers[j].texte} »`);
    }
}

for (const a of avertissements) console.log(ci ? `::warning::${a.replace(/\n/g, '%0A')}` : `⚠  ${a}`);
for (const e of erreurs) console.log(ci ? `::error::${e}` : `✗  ${e}`);
console.log(`\n${total} questions dans ${fichiers.length} univers — ${erreurs.length} erreur(s), ${avertissements.length} avertissement(s).`);
process.exit(erreurs.length ? 1 : 0);
