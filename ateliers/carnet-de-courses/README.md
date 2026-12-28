# Carnet de courses

Mini-projet HTML, CSS et JavaScript pour apprendre toutes les commandes de Codex.

| Fichier | Rôle |
| --- | --- |
| `index.html` | Le contenu de la page |
| `style.css` | L'apparence |
| `calculs.js` | Les calculs (total, prix) |
| `app.js` | L'affichage et les clics |
| `tests/` | Les tests automatiques |
| `aides/` | Fichiers prêts à copier pendant l'atelier, et la maquette |

**Voir la page** : double-cliquez sur `index.html`.
**Lancer les tests** : `node --test` (Node.js 20 ou plus récent).

## Règle métier

Le total tient compte de la quantité : 3 pains à 2 € coûtent 6 €.

## À faire pendant l'atelier

- Corriger le total
- Supprimer un article
- Cocher un article et filtrer « Tout / À acheter / Acheté »
- Garder la liste après fermeture de la page

`aides/a-relire.js` contient volontairement deux erreurs pour l'exercice de relecture. Le fichier n'est pas utilisé par le site. Ne l'importe pas dans `app.js`.

Pour faire les exercices du cahier, copie ce dossier dans tes Documents et travaille dans la copie. Ne lance pas `git init` à l'intérieur du dépôt du cours.
