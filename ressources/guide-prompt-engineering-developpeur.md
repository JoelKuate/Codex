# Prompt engineering et contexte pour le développement

**Public :** développeurs et équipes qui utilisent un assistant de code.  
**Exemples :** Codex, projet HTML, CSS et JavaScript.  
**Mise à jour :** 28 décembre 2026.

## 1. Deux questions différentes

### Prompt engineering : que demandes-tu ?

Le prompt est la demande donnée pour une tâche. L’ingénierie du prompt consiste à la rendre assez claire pour obtenir un résultat utile et vérifiable. Elle répond à des questions simples :

- Quel résultat veux-tu ?
- Que sait déjà l’assistant ?
- Quelles limites doit-il respecter ?
- Comment vérifier son travail ?
- Quel compte rendu veux-tu recevoir ?

Une demande courte peut suffire si le besoin est petit. Une demande plus risquée ou plus large a besoin de davantage de contexte et de critères de fin.

### Ingénierie du contexte : que faut-il fournir autour de la demande ?

Le contexte est l’ensemble des informations que l’assistant peut utiliser pendant son travail : consignes du projet, README, code, tests, erreur exacte, commandes, outils, décisions déjà prises et réponses précédentes.

L’ingénierie du contexte consiste à choisir les bons éléments, les rendre faciles à trouver et retirer ce qui est vieux, inutile ou contradictoire. Elle répond à cette question :

> Quelles informations et quels outils permettront à l’assistant de faire cette tâche sans deviner ?

Un prompt bien rédigé ne remplace pas un contexte manquant. Et un dossier rempli de documents ne remplace pas une demande claire.

## 2. Les sept pièces d’une demande de développement

Utilise seulement les pièces utiles à la tâche.

| Pièce | Ce qu’il faut donner | Exemple |
| --- | --- | --- |
| Résultat | Le comportement attendu, avec un verbe clair | « Ajouter un bouton pour retirer un article » |
| Contexte | Ce qui existe et le problème actuel | « La liste est créée dans app.js » |
| Portée | Les fichiers ou la zone à regarder | « Commence par index.html et app.js » |
| Contraintes | Les règles à respecter | « Garde le style actuel; aucune bibliothèque » |
| Critères de fin | Les faits qui montreront que c’est terminé | « Seul l’article choisi disparaît; le total change » |
| Vérifications | Les tests et essais réels | « Lance node --test et essaie la page » |
| Compte rendu | Les informations à rendre | « Résume les fichiers modifiés et les résultats » |

Évite les demandes comme « améliore le code » ou « rends ça plus propre » sans expliquer quel problème tu veux résoudre. Si tu ne sais pas encore quoi changer, demande d’abord une analyse ou des questions.

## 3. Modèle général à adapter

> Objectif : [résultat que je veux].  
> Contexte : [comportement actuel, erreur exacte, utilisateur concerné]. Lis d’abord les consignes du projet et les fichiers utiles.  
> Portée : [fichiers ou zone]. Ne modifie pas [zone à préserver].  
> Contraintes : [style, dépendances, sécurité, compatibilité, données].  
> Terminé quand : [critères observables].  
> Vérification : [tests et essai réel]. Montre les commandes lancées et leurs résultats.  
> Compte rendu : [format, longueur, fichiers, questions restantes].

Remplace les crochets. Ne laisse pas dans le prompt des choix que tu n’as pas décidés. Si un choix est sans importance, écris que Codex peut choisir une solution simple et expliquer ce choix.

## 4. Préparer le contexte avant d’écrire

Pour une tâche de code, commence avec ce petit paquet de contexte :

1. **Le dossier de travail.** Confirme le projet et les changements déjà présents avec git status --short.
2. **Les consignes.** Lis les AGENTS.md applicables et le README. Les règles durables vont dans les fichiers de projet; le besoin du jour reste dans le prompt.
3. **La carte des fichiers.** Repère la page, la logique, les tests, les styles et les réglages concernés.
4. **Le comportement actuel.** Note l’entrée, le résultat observé et le résultat attendu.
5. **Les preuves.** Donne le message d’erreur exact, une capture utile, un exemple minimal ou un résultat de test.
6. **Les limites.** Dis ce qui ne doit pas changer, quelles données sont fictives et si une dépendance est interdite.
7. **La vérification.** Donne la commande de tests et l’essai manuel qui correspond au besoin.

Ajoute les fichiers par petites étapes. Commence par demander à Codex de trouver les fichiers importants. Puis demande une analyse ciblée. Évite de coller tout le dépôt dans un seul prompt.

## 5. Où ranger chaque information

| Information | Emplacement adapté |
| --- | --- |
| Règles qui s’appliquent à beaucoup de tâches | AGENTS.md |
| Méthode détaillée qu’on réutilise parfois | Un skill dans un dossier dédié |
| Besoin, contexte et limites de la tâche actuelle | Prompt de la conversation |
| Choix de modèle ou réglages du client | Configuration Codex |
| Connexion à un outil externe | MCP, avec les accès nécessaires |
| Vérification à un moment donné | Hook ou automatisation, après examen |
| Travail de recherche indépendant | Sous-agent spécialisé |
| Préférence personnelle ou rappel | Mémoire, si elle existe et est activée |
| Source externe de vérité | Documentation officielle ou fichier du projet |

Ne place pas une règle d’équipe seulement dans ta mémoire personnelle. Une préférence mémorisée ne doit pas remplacer le README, un test ou une source officielle.

## 6. Choisir le niveau d’action

Dis clairement ce que l’assistant peut faire à cette étape :

- **Explorer seulement :** « Lis les fichiers et explique. Ne change rien. »
- **Planifier :** « Propose un plan; attends ma réponse avant de coder. »
- **Modifier :** « Fais la plus petite modification qui répond au besoin. »
- **Tester :** « Lance cette commande et rapporte la sortie réellement observée. »
- **Relire :** « Cherche les erreurs et les cas manquants sans modifier les fichiers. »

Sépare ces étapes quand le risque est important. Par exemple, le diagnostic d’un bug doit précéder sa correction. La consigne « ne modifie rien » guide l’agent, mais les droits techniques viennent des permissions et du bac à sable de la session.

## 7. Cas fréquents et bonne méthode

### Bug

Donne l’action qui reproduit le bug, le résultat actuel, le résultat attendu, les fichiers connus et un exemple de test. Demande d’abord un diagnostic; ensuite seulement, demande un test qui échoue pour la bonne raison et une correction limitée.

### Fonction

Décris la personne qui utilise la fonction, les actions possibles, les états, les erreurs, les limites et la façon de vérifier le résultat. Demande un plan si plusieurs fichiers ou étapes sont touchés.

### Interface web

Précise le parcours, le texte visible, le clavier, les tailles d’écran, les états vides et les messages d’erreur. Demande un essai dans le navigateur en plus des tests de code.

### Refactorisation

Nomme le code concerné et les comportements à garder. Demande d’abord une preuve de couverture, puis un changement sans nouvelle fonction visible. Compare les tests et le diff avant et après.

### Sécurité et données

Donne les entrées non fiables et la donnée à protéger. Demande des cas de démonstration sûrs. N’inclus pas de vrai secret ou de donnée personnelle dans le prompt.

### Revue

Précise le diff ou les fichiers à relire. Demande des constats concrets avec chemin, ligne, gravité et exemple. Dis de signaler seulement des problèmes vérifiables.

### Documentation

Indique le lecteur, la tâche qu’il doit réussir et la version du projet. Demande de vérifier les commandes dans le dépôt, de marquer les hypothèses et de ne pas inventer de fonction.

## 8. Construire un contexte pour un travail long

Pour une fonctionnalité sur plusieurs étapes, garde une note courte qui reste à jour :

- Objectif et critères de fin.
- Décisions approuvées.
- Fichiers importants et leur rôle.
- Commandes de test et dernier résultat observé.
- Changements déjà faits.
- Blocages et questions ouvertes.
- Prochaine étape.

Sépare les faits observés des suppositions. Date les informations qui peuvent changer. Quand une décision devient fausse, remplace-la au lieu d’empiler des notes contradictoires.

Pour un sous-agent, ne lui donne pas tout l’historique. Donne son objectif, son périmètre, les fichiers utiles, les outils permis, ce qu’il doit éviter et le format du rapport. Demande-lui des preuves et vérifie-les dans le fil principal.

## 9. Réduire les erreurs de prompt

- Une tâche principale par demande.
- Des règles compatibles entre elles.
- Des noms de fichiers exacts, vérifiés dans le dépôt.
- Des exemples d’entrée et de résultat quand le comportement peut être compris de plusieurs façons.
- Des critères de fin mesurables.
- Une commande de test actuelle, tirée du README ou du projet.
- Pas de demande d’installer, supprimer, publier ou envoyer des données sans raison claire.
- Pas de résultat de test inventé.
- Pas de demande de rapport très long quand trois lignes suffisent.

Si le résultat manque une information, ne réécris pas tout. Ajoute la contrainte oubliée et demande une nouvelle vérification ciblée.

## 10. Vérifier si le prompt est bon

Un bon prompt doit aider un autre développeur à répondre à ces questions :

1. Quel résultat faut-il produire ?
2. Où faut-il regarder ?
3. Qu’est-ce qui ne doit pas changer ?
4. Comment savoir si le travail est juste ?
5. Quelles preuves seront données à la fin ?

Pour améliorer une méthode réutilisée, essaie au moins deux cas : un où elle doit s’appliquer et un où elle ne doit pas s’appliquer. Note les erreurs, puis corrige le prompt ou le skill. Ne conclus pas à partir d’un seul exemple réussi.

## Références fiables

- [OpenAI : Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [OpenAI : guide de prompting Codex](https://developers.openai.com/cookbook/examples/codex/codex_prompting_guide)
- [OpenAI : workflows de développement avec Codex](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex)
- [OpenAI : AGENTS.md](https://developers.openai.com/codex/guides/agents-md)
- [OpenAI : skills Codex](https://developers.openai.com/codex/skills)
- [Anthropic : ingénierie du contexte pour les agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
