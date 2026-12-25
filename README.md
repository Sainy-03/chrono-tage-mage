# Chrono TAGE MAGE

Application **open source et gratuite** pour réviser le TAGE MAGE : tests blancs chronométrés, corrections pas à pas, révision espacée des erreurs et suivi du score.

**Essayer en ligne : https://sainy-03.github.io/chrono-tage-mage/**

![Page des tests blancs de Chrono TAGE MAGE](docs/tests.jpg)

## Ce qu’il y a dedans

- **13 tests blancs** de 90 questions (1 170 au total), au format actuel : 6 sous-tests de 15 questions, 20 minutes chacun, sans points négatifs.
- **Corrections pas à pas** : la méthode, le piège, et pourquoi chaque mauvaise réponse est fausse.
- **Cahier d’erreurs** : les questions ratées reviennent à J+1, J+7 et J+21.
- **Exercices générés** à l’infini, avec des niveaux de difficulté.
- **Atelier 3D** : patrons de cubes qui se plient, empilements.
- **Calcul mental, formules et cours** par sous-test.
- **Feuille de réponses** chronométrée pour les tests des livres, et import de tes propres PDF, lus dans le navigateur.
- **Estimation du score** sur 600, avec sa marge d’erreur.

Le programme du jour est volontairement strict : certaines pages s’ouvrent une fois le minimum fait, ou avec « Ouvrir quand même ».

## Lancer en local

Pas de dépendance à installer, pas de build. Dans le dossier du projet :

```
npx serve
```

## Vie privée

Pas de compte ni de serveur : ta progression reste dans le `localStorage` de ton navigateur. Vider les données du site l’efface. La seule requête externe au chargement concerne les polices (Google Fonts).

## Adapter à ta date de test

Le programme est réglé pour la session du 4 mars 2027.

- `types.js` : date du test (`EXAM_YMD`, `EXAM_FR`, `EXAM_FR_S`).
- `app.js`, section « Calendrier » : début du programme et changements de phase.

Quelques textes citent aussi des dates de 2027 (inscriptions, écoles) : vérifie-les sur les sites officiels.

## Structure

| Fichiers | Rôle |
|---|---|
| `app.js` | Navigation, passage des tests, score, sauvegarde |
| `b01.js` à `b13.js` | Les 13 tests blancs |
| `gen2.js` à `gen5.js` | Générateurs de questions |
| `corr.js`, `vis.js`, `recettes.js` | Corrections et schémas |
| `cours.js`, `tech.js`, `auto.js`, `calcrapide.js` | Cours, techniques, cartes, calcul mental |
| `seance.js`, `prof.js`, `suivi.js`, `faibles.js` | Séances guidées, programme du jour, suivi, jeu |
| `space.js`, `atelier3d.js` | Moteur et questions 3D |
| `import.js`, `lib/` | Import de PDF (pdf.js) |

## Contribuer

Une erreur dans une question ou une correction ? Ouvre une issue avec le numéro du test, le sous-test et la question.

## À savoir

- Projet indépendant, **sans lien avec la FNEGE**, qui organise le TAGE MAGE. La marque appartient à son propriétaire.
- Les questions sont originales et ont été rédigées avec l’aide de Claude (IA). Aucune question officielle n’est reproduite. Des erreurs restent possibles et la difficulté n’est pas calibrée sur le vrai test.

## Licence

[MIT](LICENSE). pdf.js (dossier `lib/`) reste sous [licence Apache 2.0](lib/PDFJS-LICENSE.txt), © Mozilla Foundation.
