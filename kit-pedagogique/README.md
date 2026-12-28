# Kit pédagogique : consignes, skills, sous-agents et tests

Ce dossier fournit des exemples complets à lire, modifier et essayer dans un projet de formation. Les fichiers sous `modeles/` sont des modèles : copiez uniquement ceux qui répondent à un besoin réel.

## Les fichiers

| Fichier | À quoi il sert |
| --- | --- |
| [`modeles/AGENTS.md`](modeles/AGENTS.md) | Règles permanentes du projet, avec une démarche centrée sur les tests |
| [`modeles/tests/AGENTS.md`](modeles/tests/AGENTS.md) | Exemple de consignes supplémentaires limitées au dossier des tests |
| [`modeles/.codex/config.toml.example`](modeles/.codex/config.toml.example) | Choix du modèle, niveau de raisonnement, permissions de session et limites de délégation |
| [`modeles/.codex/agents/test-runner.toml`](modeles/.codex/agents/test-runner.toml) | Sous-agent chargé de lancer les tests et de rapporter les résultats |
| [`modeles/.codex/agents/test-reviewer.toml`](modeles/.codex/agents/test-reviewer.toml) | Sous-agent chargé de chercher des problèmes dans les changements et les tests |
| [`modeles/.agents/skills/test-workflow/SKILL.md`](modeles/.agents/skills/test-workflow/SKILL.md) | Méthode réutilisable pour avancer par test, correction et vérification |
| [`modeles/workflows/test-driven.md`](modeles/workflows/test-driven.md) | Déroulé complet d’une tâche de développement orientée tests |
| [`sources-fiables.md`](sources-fiables.md) | Documentation actuelle et dépôts utiles à explorer ou cloner |

## Copier les modèles

Dans votre propre dépôt, copiez le contenu de `modeles/` à la racine du projet. Renommez ensuite `.codex/config.toml.example` en `.codex/config.toml`, puis vérifiez le modèle et les commandes de test. N’activez pas une configuration de projet avant d’avoir relu son contenu et fait confiance au dépôt.

Les fichiers `AGENTS.md`, `.agents/skills/` et `.codex/agents/` voyagent avec le dépôt. La configuration de projet `.codex/config.toml` dépend de la confiance accordée au dépôt. L’exemple choisit un modèle actuel à titre d’illustration : remplacez-le si votre offre ou votre sélecteur Codex ne le propose pas.

## Comprendre qui fait quoi

- **`AGENTS.md`** décrit les règles qui s’appliquent au travail dans un dossier. Ce n’est pas un réglage de modèle ni une barrière de sécurité.
- **Un skill** range une méthode dans un dossier avec `SKILL.md`. Codex le propose quand la demande correspond à sa description; on peut aussi l’appeler avec `$test-workflow`.
- **Un sous-agent personnalisé** a un rôle, des consignes et, au besoin, son propre choix de modèle ou de raisonnement. Les fichiers d’exemple sont en TOML.
- **`config.toml`** règle le client ou le projet : modèle, bac à sable, approbations, sous-agents et autres fonctions disponibles.
- **Un workflow** donne l’ordre des actions et les décisions à vérifier.
- **La mémoire** est un rappel personnel facultatif. Pour les règles d’équipe, préférer des fichiers versionnés. Le guide bonus explique les autres surfaces : MCP, hooks, règles `.rules`, plugins et portée de chaque fichier.

## Options d’un agent personnalisé

Un agent Codex en TOML doit avoir trois champs : `name`, `description` et `developer_instructions`. Il peut aussi choisir `model`, `model_reasoning_effort`, `model_reasoning_summary` et `model_verbosity`. Les fonctions prises en charge peuvent être réduites avec des options `features.*`; un agent peut aussi désactiver certains skills via `skills.config`.

Le bac à sable, la politique d’approbation, le fournisseur de modèle et les serveurs MCP viennent de la session principale. Un fichier d’agent ne peut pas accorder à son sous-agent des droits différents. Les réglages communs, comme le nombre de sous-agents simultanés ou leur modèle par défaut, vont dans la table `[agents]` de `config.toml`. Les champs et modèles disponibles changent : vérifie la référence liée dans [`sources-fiables.md`](sources-fiables.md).

Un skill a un autre format : un dossier avec `SKILL.md`, dont l’en-tête YAML contient `name` et `description`. On peut y ajouter des références, des scripts et des ressources si la méthode en a besoin. Le skill donne une procédure; il ne choisit pas le modèle et n’ajoute pas de permissions.

## Essai simple

1. Copie les modèles dans une copie de travail du Carnet de courses.
2. Lisez les deux fichiers `AGENTS.md` et comparez la règle générale avec celle de `tests/`.
3. Ouvrez Codex dans ce projet et demandez-lui de suivre `$test-workflow` pour ajouter un petit cas de test.
4. Demandez explicitement un travail parallèle, par exemple : « Fais relire les changements par `test-reviewer` et demande à `test-runner` de lancer les tests. Attends leurs rapports. Ne leur donne pas le même fichier à modifier. »
5. Dans Codex, utilisez `/subagents` pour consulter les fils de sous-agents. Regardez le modèle affiché ou sélectionné et comparez-le au réglage d’exemple.
6. Vérifiez vous-même les fichiers modifiés, la sortie des tests et `git diff`.

Les consignes d’un sous-agent peuvent lui demander de ne pas modifier de fichiers, mais elles ne créent pas à elles seules une permission de lecture seule. Les sous-agents locaux héritent des permissions de la session principale.

## Ajuster au vrai projet

Si ton dépôt utilise un autre langage, remplace `node --test` par sa commande de test. Précise les tests rapides, la suite complète, les dépendances à éviter, les cas limites importants et le compte rendu attendu. Garde les consignes courtes et vérifiables. Pour les options disponibles aujourd’hui, suis les liens de [`sources-fiables.md`](sources-fiables.md).

