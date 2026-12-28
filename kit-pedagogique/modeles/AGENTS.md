# Consignes du projet

`AGENTS.md` est un fichier de consignes en Markdown, pas un formulaire avec une liste fixe de champs. Ajoute les règles qui aident vraiment l’équipe : but du projet, dossiers importants, commandes, tests, conventions, données à protéger, dépendances, fichiers générés, documentation et méthode de relecture. Retire les rubriques sans rapport avec le projet. Le choix du modèle, les permissions et les connexions se règlent ailleurs, notamment dans `config.toml`.

## But

Tu aides l’équipe à faire évoluer le Carnet de courses, un petit site en HTML, CSS et JavaScript. Chaque changement doit garder les comportements déjà utiles et ajouter des vérifications qui montrent le résultat attendu.

## Avant de changer un fichier

1. Lis ce fichier, les éventuels `AGENTS.md` des dossiers concernés et le `README.md`.
2. Regarde `git status --short` pour repérer les changements déjà présents. Ne les écrase pas.
3. Lis le code et les tests proches du sujet. Explique brièvement ce que tu as compris avant une modification importante.
4. Fais une modification limitée à la demande. N’ajoute pas de dépendance sans expliquer son utilité et son coût.

## Code, fichiers et données

- Garde le style et les conventions déjà utilisés dans le dossier concerné.
- Ne modifie pas les données d’exemple, les fichiers générés ou les paramètres de déploiement sans lien direct avec la demande.
- N’ajoute jamais de secret, mot de passe, token ou donnée personnelle dans le code, les tests ou le compte rendu.
- Quand une demande touche aux entrées utilisateur, vérifie les cas invalides et évite d’afficher du contenu fourni par l’utilisateur comme du code exécutable.
- Si l’architecture ou le comportement attendu n’est pas clair, relève le point avant de faire un changement large.

## Façon de travailler avec les tests

1. Reformule le résultat attendu avec un exemple normal et, si utile, une limite ou une entrée incorrecte.
2. Écris d’abord un test qui décrit ce résultat, ou complète le test pertinent.
3. Lance ce test avant de corriger le code. S’il échoue pour la raison attendue, indique-le; s’il échoue pour une autre raison, règle d’abord ce blocage.
4. Fais le changement le plus petit qui fait réussir le test.
5. Relance le test ciblé puis la suite complète. Termine par une lecture du diff.

Pour ce projet, la commande de tests est :

```text
Tous les systèmes : node --test
```

Ne change pas un test uniquement pour faire disparaître un échec. Si la demande porte précisément sur les tests, explique les cas ajoutés ou retirés. Ne dis pas qu’une vérification a réussi si tu ne l’as pas lancée et observée.

## Déléguer un travail indépendant

Quand cela apporte une vraie vérification en plus, demande à Codex de déléguer des tâches séparées :

- `test-runner` lance la commande de tests et rapporte la commande, le code de sortie et les erreurs observées.
- `test-reviewer` relit les changements et cherche les cas non couverts ou les régressions possibles.

Donne à chacun une question précise, demande des chemins et des preuves, puis lis leurs rapports. Ne demande pas à deux sous-agents de modifier les mêmes fichiers. Le fil principal reste responsable du changement, du diff et du compte rendu final.

## Skills

Pour une demande de développement ou de correction qui demande des tests, suis `$test-workflow`. Si le skill n’est pas disponible, suis la méthode de test décrite dans ce fichier et signale simplement que le skill n’a pas été trouvé.

## Fin de tâche

Avant de conclure :

- relis `git diff` et vérifie que seuls les fichiers utiles ont changé;
- donne la liste courte des modifications;
- indique les commandes de test lancées et leurs résultats exacts;
- signale clairement tout test non lancé ou tout point qui reste à vérifier.

N’effectue pas de commit ou de publication sans demande explicite.

