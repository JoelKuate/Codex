# Codex, de zéro à l’autonomie

Supports et ateliers d’une formation pratique à Codex. Le parcours commence par les bases, puis avance vers les tests, les consignes de projet, les skills, les sous-agents et l’automatisation.

## Parcours conseillé

1. Présenter le [support du jour 1](supports/Codex_Jour1_Premiers_pas.html).
2. Faire pratiquer les étapes dans le [cahier d’exercices](supports/Codex_Cahier_exercices.html).
3. Continuer avec le [support du jour 2](supports/Codex_Jour2_Aller_plus_loin.html).
4. Utiliser le [répertoire des commandes](supports/Codex_Commandes_A_a_Z.html) comme aide-mémoire. Une fiche explique leur rôle, le bon moment pour les lancer et le résultat attendu.
5. Pour approfondir les consignes, les skills, la mémoire et les réglages, consulter le [guide bonus](bonus/guide-agents-skills-memoire-codex.md) et le [kit de modèles pédagogiques](kit-pedagogique/README.md).
6. Pour améliorer les demandes de développement, lire les ressources sur le [prompt engineering](ressources/guide-prompt-engineering-developpeur.md) et le [pack de 50 prompts](ressources/50-prompts-developpement.md).

Les supports HTML s’ouvrent dans un navigateur. Le projet pratique est le Carnet de courses, en HTML, CSS et JavaScript. Pour faire les exercices, copie `ateliers/carnet-de-courses` dans tes Documents et travaille dans cette copie. Ainsi, les commandes Git des exercices ne touchent pas au dépôt du cours.

## Contenu

| Dossier | Contenu |
| --- | --- |
| [`supports/`](supports/) | Présentations des deux jours, cahier participant et aide-mémoire des commandes |
| [`ateliers/carnet-de-courses/`](ateliers/carnet-de-courses/) | Projet web et ses exemples d’aide à la revue |
| [`bonus/`](bonus/) | Guide de référence sur les mécanismes de personnalisation de Codex |
| [`kit-pedagogique/`](kit-pedagogique/) | Modèles prêts à adapter pour AGENTS.md, les skills, les sous-agents et un workflow de test |
| [`ressources/`](ressources/) | Guide de prompt engineering et pack de 50 prompts de développement |

## Commencer un atelier

Ouvre un terminal dans ta copie du Carnet de courses :

```powershell
node --test
```

Ouvre aussi `index.html` dans ton navigateur pour voir la page. Les commandes et les fichiers du projet sont décrits dans [`ateliers/carnet-de-courses/README.md`](ateliers/carnet-de-courses/README.md).

## À propos des corrigés

La version corrigée reste dans la copie du formateur et n’est pas incluse dans le dépôt participant. Le dossier `formateur/` est ignoré par `.gitignore`.

## Sources et évolution

Les réglages de Codex évoluent. Le kit indique les concepts à comprendre et renvoie vers la documentation officielle pour les valeurs disponibles dans la version installée. Les modèles sont des exemples : relisez-les et adaptez-les avant de les copier dans un autre projet.

