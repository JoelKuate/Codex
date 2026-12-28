# Sources fiables pour apprendre et trouver des exemples

Liens vérifiés le 28 décembre 2026. Les dépôts évoluent : relis leur README, leur licence et les instructions de la version courante avant de copier quoi que ce soit.

## Documentation officielle Codex

- [AGENTS.md : consignes de projet](https://developers.openai.com/codex/guides/agents-md) — emplacement, portée et lecture des consignes.
- [Skills Codex](https://developers.openai.com/codex/skills) — structure et création d’un skill.
- [Sous-agents et agents personnalisés](https://developers.openai.com/codex/subagents) — agents spécialisés, modèles, raisonnement et héritage des permissions.
- [Réglages de base](https://developers.openai.com/codex/config-basic) et [référence complète de `config.toml`](https://developers.openai.com/codex/config-reference) — valeurs actuelles et priorités de configuration.
- [Mémoire locale et mémoire ChatGPT](https://learn.chatgpt.com/docs/customization/memories) — deux fonctions différentes, avec des réglages distincts.
- [Bac à sable et approbations](https://learn.chatgpt.com/docs/sandboxing), [MCP dans Codex](https://developers.openai.com/codex/mcp), [hooks](https://learn.chatgpt.com/docs/hooks), [règles de commandes](https://learn.chatgpt.com/docs/agent-configuration/rules) et [plugins](https://developers.openai.com/plugins/concepts/plugins) — fonctions avancées à étudier après les bases.
- [Format Agent Skills](https://agentskills.io/specification) — format ouvert de skills et champs communs entre produits compatibles.

## Dépôts à explorer ou cloner

| Dépôt | Bon usage en formation | Point à vérifier |
| --- | --- | --- |
| [openai/plugins](https://github.com/openai/plugins) | Source actuelle recommandée par OpenAI pour des exemples de plugins Codex. Dans un plugin, explore `agents/` pour les rôles, `skills/` pour les skills, et les fichiers de configuration pour les commandes, hooks et connexions MCP. | Un exemple de plugin peut dépendre d’outils ou de services particuliers. Lis le README du plugin avant de reprendre une partie. |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | Lire la spécification ouverte et des exemples de structure de skill. | Le format du skill peut être portable, mais les agents et leurs outils ne le sont pas forcément. |
| [anthropics/skills](https://github.com/anthropics/skills) | Comparer des skills publiés par l’équipe Anthropic et étudier des approches complètes. | Ce dépôt vise d’abord les produits Anthropic. Vérifie la licence de chaque dossier; ne suppose pas qu’un skill fonctionne sans adaptation dans Codex. |
| [openai/codex](https://github.com/openai/codex) | Lire le code source du client Codex et suivre son évolution. | C’est le dépôt du produit, pas une galerie de fichiers prêts à copier dans son projet. |

### Cloner dans un dossier de travail

Ces commandes créent des copies locales séparées. Elles ne configurent pas Codex et n’installent aucun agent :

```bash
git clone --depth 1 https://github.com/openai/plugins.git
git clone --depth 1 https://github.com/agentskills/agentskills.git
git clone --depth 1 https://github.com/anthropics/skills.git
git clone --depth 1 https://github.com/openai/codex.git
```

Pour ne récupérer qu’un skill ou un plugin, préfère le lien GitHub vers le dossier précis ou un checkout partiel Git. Avant de copier, vérifie le fichier `LICENSE`, les avis de droits dans le dossier, les scripts, les dépendances, les accès MCP et les hooks. Ne copie pas de clés, de tokens, de configuration personnelle ou de fichiers d’état.

## Dépôt ancien à ne pas choisir comme source actuelle

Le dépôt [openai/skills](https://github.com/openai/skills) est indiqué comme **déprécié** par son propre README. Pour les exemples actuels de skills et plugins Codex, celui-ci renvoie vers [openai/plugins](https://github.com/openai/plugins). Le dépôt ancien reste consultable, mais ce n’est plus le point de départ recommandé pour un cours à jour.

## Vérification rapide d’un exemple trouvé

Avant de reprendre un agent ou un skill :

1. Confirme l’identité du dépôt et regarde son activité récente.
2. Lis son README et la licence du dossier exact.
3. Lis toutes les instructions, scripts et configurations avant de les copier.
4. Repère les commandes qui écrivent, téléchargent, publient ou contactent un service.
5. Remplace les chemins, commandes, modèles et noms propres au dépôt d’origine.
6. Essaie le résultat dans une branche ou une copie de travail avec des droits limités.
7. Relis le diff et vérifie le comportement avec le test prévu.

