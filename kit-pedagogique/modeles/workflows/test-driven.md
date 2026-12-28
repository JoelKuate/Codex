# Workflow : une modification guidée par les tests

Ce déroulé aide à transformer une demande en changement vérifiable. Adapte les commandes au projet.

## 1. Comprendre la demande

- Quel comportement doit changer ?
- Quel exemple concret montre le résultat attendu ?
- Que faut-il garder identique ?
- Quel résultat permettra de dire « c’est terminé » ?

Note ces réponses avant d’écrire du code.

## 2. Repérer le bon endroit

Lis `AGENTS.md`, le README, le code touché et ses tests. Lance `git status --short`. Ne remplace pas des changements déjà présents. Trouve la commande de test officielle du projet.

## 3. Choisir les cas

Pour chaque comportement, note un cas normal. Ajoute les limites pertinentes : valeur minimale ou maximale, entrée vide, valeur incorrecte, données absentes ou erreur externe. Ne teste pas un scénario sans rapport avec la demande.

## 4. Écrire et lancer le test d’abord

Ajoute ou adapte un test qui décrit le résultat voulu. Lance-le avant la correction. Un échec est utile s’il pointe vers le comportement absent. Si la commande ne démarre pas, distingue le problème de configuration d’un échec fonctionnel.

## 5. Corriger petit à petit

Fais le changement le plus simple qui fait passer le test. Ne réécris pas des zones sans rapport. Relance le test ciblé après chaque correction.

## 6. Vérifier l’ensemble

Lance la suite complète, puis inspecte `git diff`. Vérifie que le test couvre bien le besoin, que les anciens cas restent présents et qu’aucun fichier étranger n’a changé.

Pour le Carnet de courses :

```bash
node --test
```

## 7. Demander deux regards séparés

Si le travail s’y prête, demande au sous-agent `test-reviewer` : « Relis ce diff sans modifier de fichier. Cherche un bug ou un cas limite absent. Cite les chemins et donne un exemple vérifiable. »

Demande au sous-agent `test-runner` : « Lance la commande de tests prévue par le projet sans modifier de fichier. Rends la commande exacte, le code de sortie et le résultat observé. »

Attends les rapports et vérifie leurs affirmations. Les sous-agents peuvent signaler un problème; ils ne remplacent ni la lecture du diff ni la décision du fil principal. Évite de leur attribuer des tâches d’écriture qui se chevauchent.

## 8. Rendre compte

Le compte rendu final indique :

- ce qui a changé et pourquoi;
- les tests exécutés et leur résultat observé;
- les rapports de relecture utiles;
- ce qui reste à faire ou ce qui n’a pas pu être vérifié.

