# Guide bonus — AGENTS.md, skills, mémoire et réglages Codex

**Mise à jour : 28 décembre 2026**  
Ce guide complète les modules sur `AGENTS.md`, `config.toml`, les skills, MCP, les hooks et les sous-agents. Il vise surtout Codex CLI, l’extension IDE et l’application de bureau. Les options et leur disponibilité varient selon la version, le produit et les règles de l’organisation : vérifier la documentation actuelle avant de recopier une commande ou une valeur de configuration.

Pour la mise en pratique pas à pas, utilisez la [fiche bonus du cahier d’exercices participant](../supports/Codex_Cahier_exercices.html#bonus). Pour copier et adapter les fichiers, ouvrez le [kit pédagogique](../kit-pedagogique/README.md).

## 1. Choisir le bon endroit

La question utile est : **cette information doit-elle s’appliquer une fois, à chaque tâche, ou seulement quand une méthode est demandée ?**

| Besoin | Où le mettre | Quand Codex s’en sert |
| --- | --- | --- |
| Demande valable une seule fois | Message de la conversation | Pour la tâche en cours |
| Règle durable d’un projet ou d’une équipe | `AGENTS.md` | Au démarrage, pour le dossier concerné |
| Habitude personnelle valable dans plusieurs projets | `~/.codex/AGENTS.md` | Dans les projets de cet utilisateur |
| Méthode répétée avec plusieurs étapes | Un skill `SKILL.md` | Quand le skill est choisi ou jugé pertinent |
| Modèle, permissions, réseau, serveurs ou autres options Codex | `config.toml` | Selon la portée du réglage |
| Accès à un outil externe, comme GitHub ou une base de tickets | Serveur MCP | Quand Codex appelle l’un de ses outils |
| Action automatique à un moment donné | Hook | Lors de l’événement configuré |
| Analyse à confier à des rôles spécialisés | Sous-agents ou agents personnalisés | Quand Codex délègue une partie du travail |
| Rappel d’un travail passé | Mémoire locale Codex, si activée | Dans certaines conversations futures |
| Plan, état ou décision d’un projet long | Document du projet, par exemple `PLANS.md` | Quand Codex le lit ou qu’une consigne lui demande de le lire |
| Partager plusieurs skills ou les distribuer avec des outils | Plugin | Après installation et selon le produit utilisé |

Ces éléments se complètent. Exemple : `AGENTS.md` dit « vérifier la page avant livraison », un skill décrit comment faire cette vérification, un hook peut lancer une commande de contrôle à la fin d’un tour, et les permissions déterminent ce que Codex peut réellement toucher.

## 2. `AGENTS.md` : les règles durables du projet

`AGENTS.md` est un fichier Markdown sans schéma spécial obligatoire. Il contient des consignes lisibles : contexte utile, commandes, conventions, limites et définition du travail terminé. Codex le découvre automatiquement au lancement d’une session locale. Il n’est pas nécessaire d’ajouter des balises YAML.

### Emplacements et priorité

Les emplacements courants sont :

- **Personnel** : `~/.codex/AGENTS.md` (ou dans le dossier défini par `CODEX_HOME`).
- **Projet** : `AGENTS.md` à la racine du dépôt.
- **Partie de projet** : un `AGENTS.md` dans un sous-dossier, pour ses fichiers et sous-dossiers.
- **Remplacement temporaire ou plus précis** : `AGENTS.override.md` à la place du fichier `AGENTS.md` du même niveau.

Codex assemble les consignes personnelles puis les consignes du projet, de la racine jusqu’au dossier courant. **Il choisit au maximum un fichier de consignes par dossier** : s’il trouve `AGENTS.override.md`, il utilise celui-ci à la place de `AGENTS.md` à cet emplacement. Les niveaux plus proches du dossier de travail arrivent plus tard dans la chaîne et peuvent préciser une règle générale. Un fichier dans `services/paiement/` est dans la chaîne si Codex travaille depuis ce dossier; si vous démarrez Codex à la racine, demandez-lui explicitement de lire les règles de ce sous-dossier lorsqu’elles s’appliquent. Évitez les contradictions : expliquez clairement l’exception et son périmètre.

Par défaut, le nom reconnu est `AGENTS.md`; `AGENTS.override.md` est également pris en charge. Des noms de repli, comme `TEAM_GUIDE.md`, peuvent être configurés dans `config.toml`. Codex limite la taille combinée des consignes à **32 Kio par défaut** (`project_doc_max_bytes`). Dans un grand dépôt, répartir les règles par dossiers est souvent plus clair que d’augmenter cette limite.

### Ce qu’il est utile d’écrire

- Une phrase sur le projet et les fichiers d’entrée.
- Les commandes réellement disponibles pour lancer, tester ou vérifier le travail.
- Les conventions qui évitent des erreurs récurrentes.
- Les contraintes de données, de dépendances, de compatibilité ou de fichiers à préserver.
- Les conditions observables qui permettent de dire que le travail est terminé.
- Si l’équipe utilise Codex Code Review dans GitHub, une section `## Code Review Rules` avec quelques invariants importants et la manière sûre de les respecter.

### Ce qu’il vaut mieux laisser ailleurs

- La demande spécifique d’aujourd’hui : la garder dans le message de la tâche.
- Une longue procédure optionnelle : en faire un skill.
- Un plan temporaire, les notes d’une phase ou le journal de progression : utiliser des documents de projet distincts.
- Un mot de passe, une clé ou des données personnelles réelles : ne pas les mettre dans les consignes, les skills, la mémoire ou le dépôt.

### Exemple de départ

```md
# Carnet de courses — consignes Codex

## Le projet
- Page web en HTML, CSS et JavaScript, sans dépendance externe.
- L’interface est dans `index.html`; la logique est dans `app.js`.

## Commandes utiles
- Tests : `node --test`

## Règles
- Conserve le design existant sauf demande explicite.
- Affiche les saisies avec `textContent`.
- N’ajoute pas de dépendance sans expliquer pourquoi.
- Utilise des données fictives dans les exemples.

## Terminé quand
- Les tests concernés passent et leur résultat est indiqué.
- Le diff ne contient pas de changement sans rapport avec la demande.
```

Une règle doit être assez précise pour changer une décision. « Fais du bon code » est trop vague. « Après une modification de `app.js`, lance `node --test` et indique le résultat observé » est vérifiable.

### Limite essentielle

`AGENTS.md` **guide** Codex; ce n’est pas une barrière d’accès. Une consigne comme « ne supprime pas les tests » n’empêche pas techniquement une suppression. Pour les limites réelles, utiliser le bac à sable, les approbations, les permissions du système, les règles de l’organisation, les protections GitHub et la CI. Une relecture par Codex reste un avis supplémentaire.

## 3. Skills : les méthodes réutilisables

Un skill est un petit dossier qui décrit une méthode utilisable dans plusieurs tâches. Il est lu à la demande : Codex connaît d’abord le nom et les informations de découverte, puis lit `SKILL.md` lorsqu’il sélectionne le skill. Un skill peut aussi contenir des références, des scripts et des ressources.

### Structure et emplacements actuels

```text
.agents/
└── skills/
    └── verifier-page/
        ├── SKILL.md
        ├── references/   # facultatif
        ├── scripts/      # facultatif
        └── assets/       # facultatif
```

Pour une équipe, placer le skill dans `.agents/skills/` du dépôt et le versionner avec Git. Pour un usage personnel entre plusieurs projets, le dossier courant est `~/.agents/skills/`. Codex peut aussi avoir des emplacements administrateur ou fournis par le système. Dans un dépôt avec des sous-dossiers, Codex cherche également les skills dans les dossiers `.agents/skills` pertinents entre le dossier courant et la racine.

`SKILL.md` commence par un en-tête YAML avec `name` et `description` :

```md
---
name: verifier-page
description: Vérifie le Carnet de courses avant livraison. À utiliser pour contrôler ou livrer cette page.
---

# Vérifier la page

1. Lance `node --test` et rapporte le résultat exact.
2. Vérifie que chaque champ de `index.html` a une étiquette.
3. Vérifie que les saisies de `app.js` sont affichées avec `textContent`.
4. N’effectue aucune modification; cite le fichier observé pour chaque constat.
```

**Appel** : dans le CLI ou l’extension IDE, demander `/skills` pour voir les skills et utiliser `$verifier-page` pour en invoquer un. Dans ChatGPT, la sélection d’un skill utilise `@`. La sélection automatique existe aussi, mais l’appel explicite est plus fiable quand la méthode est importante. Les versions récentes du CLI peuvent omettre la description de la liste de skills envoyée au modèle; un nom clair et `$nom-du-skill` évitent de compter uniquement sur une description.

### Quand créer un skill ?

Créer un skill si une même tâche revient et que son ordre, ses contrôles ou son format de sortie comptent. Garder un seul objectif reconnaissable par skill. Commencer par des instructions; ajouter un script seulement si une vérification mécanique répétée le justifie. Les scripts exécutables méritent une relecture et des permissions adaptées.

Pour l’améliorer, faire au moins un essai où il doit s’activer et un autre où il ne doit pas s’activer. Vérifier que les résultats reflètent les fichiers réels et que le skill ne commence pas une action non demandée. Deux skills portant le même nom ne sont pas fusionnés : les renommer pour éviter l’ambiguïté.

Un skill ne donne pas à Codex des droits supplémentaires. Il décrit un déroulé; ses outils et permissions viennent de la session.

## 4. Mémoire : rappel utile, jamais règle obligatoire

Il faut distinguer deux fonctions :

- **Mémoire locale Codex** : disponible dans les clients locaux compatibles, comme le CLI, l’extension IDE et l’application de bureau. Elle est distincte de l’historique de la conversation.
- **Mémoire ChatGPT sur le Web** : gérée par les paramètres de mémoire du compte et de l’espace de travail; elle n’est pas le magasin local de mémoire Codex.

La mémoire locale Codex est **désactivée par défaut** dans la documentation actuelle. Selon le produit, elle peut être activée dans les paramètres de personnalisation ou dans `config.toml` :

```toml
[features]
memories = true
```

Dans une conversation locale, `/memories` permet de choisir si le chat peut utiliser les mémoires existantes et s’il peut contribuer à de futures mémoires. L’activation globale et le choix d’un chat sont deux réglages distincts. La génération se fait en arrière-plan pour certaines conversations admissibles; une mémoire n’est donc pas nécessairement écrite dès la fin du chat.

Les mémoires locales se trouvent sous `$CODEX_HOME` (souvent `~/.codex`) dans des dossiers de mémoire versionnés, dont `memories/` et `memories_v2/`. Le choix dépend de la configuration et de l’historique du profil. Ce sont des fichiers d’état générés : il est possible de les inspecter pour comprendre ce qui a été retenu, mais la documentation recommande de ne pas faire de leur modification manuelle le moyen principal de gérer la mémoire.

**À retenir pour la formation :** utiliser la mémoire comme rappel de préférences ou de leçons utiles. Pour une règle qui doit s’appliquer à toute l’équipe, l’écrire dans `AGENTS.md` ou dans une documentation versionnée. Pour une vérité technique actuelle, vérifier les fichiers du projet. Ne jamais supposer que Codex se souvient d’une conversation précédente, qu’une préférence a été enregistrée, ou qu’une mémoire est à jour. Ne pas y mettre de secret; relire les fichiers avant de partager un dossier `CODEX_HOME`.

## 5. `config.toml` et les vraies limites d’action

`config.toml` règle le client Codex. Il ne remplace pas `AGENTS.md` : le premier contrôle le fonctionnement de l’outil, le second donne les consignes de travail.

| Portée | Emplacement courant | Exemple de rôle |
| --- | --- | --- |
| Utilisateur | `~/.codex/config.toml` | Préférences personnelles et paramètres communs |
| Projet de confiance | `.codex/config.toml` | Réglages adaptés à ce dépôt |
| Profil nommé | `~/.codex/<profil>.config.toml` | Réglages alternatifs sélectionnés avec `--profile` |
| Une seule commande ou session | Options CLI ou `-c` | Remplacement ponctuel |
| Organisation ou machine administrée | Configuration administrée, notamment `requirements.toml` | Limites qui peuvent contraindre les autres niveaux |

Pour les réglages locaux, les remplacements CLI passent en premier; les fichiers de projet de la racine au dossier courant suivent; viennent ensuite le profil, la configuration utilisateur, les valeurs administrées et système applicables, puis les valeurs intégrées. **Codex ne charge la configuration de projet `.codex/` que lorsque le projet est considéré comme digne de confiance.** L’organisation peut imposer des valeurs qui priment sur un réglage local.

Les réglages courants concernent le modèle et le raisonnement, le bac à sable et les approbations, la recherche Web, les serveurs MCP, les agents, les skills, les hooks, les plugins, les profils et certaines variables d’environnement. Les options disponibles changent : consulter la référence avant de recopier un exemple trouvé sur un blog.

La distinction importante pour les permissions :

- **Bac à sable** : limite les fichiers et ressources réseau accessibles aux commandes.
- **Politique d’approbation** : détermine quand Codex s’arrête pour demander un accord.
- **Permissions système ou organisationnelles** : fixent ce que le compte et l’environnement autorisent réellement.
- **Consignes** : expliquent ce qu’il faut faire, sans remplacer les contrôles ci-dessus.

Dans les réglages courants, `read-only` sert à explorer, `workspace-write` autorise le travail dans l’espace défini, et `danger-full-access` enlève les limites du bac à sable. `on-request` demande un accord lorsqu’une action sort du cadre autorisé. Les combinaisons offertes dépendent du client et de l’organisation. D’anciens tutoriels peuvent contenir des options supprimées, comme la politique d’approbation `untrusted`; ne pas les recopier sans vérification.

### Règles d’exécution `.rules` — niveau avancé

Codex CLI prend aussi en charge des règles `.rules` pour décider si certaines commandes qui sortent du bac à sable sont autorisées, demandent une approbation ou sont bloquées. Elles peuvent se trouver dans `~/.codex/rules/` ou dans `.codex/rules/` pour un projet de confiance. La syntaxe utilise Starlark et le mécanisme est indiqué comme expérimental dans la documentation : ne pas le confondre avec du Markdown `AGENTS.md`.

Exemple de forme, à adapter et tester avant usage :

```python
prefix_rule(
    pattern = ["gh", "pr", "view"],
    decision = "prompt",
    justification = "Demander avant toute lecture de pull request.",
    match = ["gh pr view 123"],
    not_match = ["gh pr list"],
)
```

La commande `codex execpolicy check --rules <fichier.rules> -- <commande>` permet de vérifier le résultat d’une règle. Ces règles complètent le bac à sable et les approbations; elles ne rendent pas les consignes Markdown contraignantes et ne remplacent pas les permissions du système ou de l’organisation.

## 6. MCP et plugins : connecter puis partager

**MCP** est le protocole de connexion à des outils ou à des sources externes. Un serveur peut proposer de la lecture, de la recherche ou des actions qui modifient un système. Une skill peut expliquer quand l’utiliser et comment vérifier le résultat; MCP fournit les outils et la connexion.

Avant d’ajouter un serveur : connaître son éditeur, sa destination, les données qui partent, ses permissions et son mode d’authentification. Commencer si possible par un accès en lecture seule et par le plus petit nombre d’outils nécessaire. Ne placer aucun jeton ou mot de passe dans le prompt, un skill ou un fichier versionné.

Un **plugin** est un paquet installable qui peut réunir un ou plusieurs skills, une connexion MCP et, dans certains cas, des hooks ou des ressources d’interface. Il facilite la distribution; il ne rend pas les éléments du paquet automatiquement sûrs. Examiner l’origine, les accès et les scripts avant installation ou activation.

Dans le CLI, les commandes de gestion MCP et leurs options évoluent; les supports montrent notamment `codex mcp add`, `codex mcp list` et `codex mcp remove`. Vérifier `codex mcp --help` et la documentation de la version utilisée. Les serveurs configurés dans la session parente sont aussi la référence pour ses sous-agents.

## 7. Hooks : automatiser un événement précis

Un hook est une commande ou un outil appelé à un moment du cycle Codex : au début ou à la fin d’une session, à l’envoi d’une demande, avant ou après un outil, pendant une demande d’approbation, au lancement d’un sous-agent ou lors d’une autre étape prise en charge.

Les hooks se configurent dans `hooks.json` ou dans des tables `[hooks]` de `config.toml`. Les emplacements courants sont `~/.codex/hooks.json` pour l’utilisateur et `.codex/hooks.json` pour un projet de confiance. Les hooks de plugins peuvent également intervenir. Codex demande de relire et de faire confiance aux hooks non gérés avant leur exécution.

Exemple pédagogique : un hook `Stop` qui lance les tests peut rappeler à l’équipe de vérifier le projet. Mais il ne prouve pas à lui seul que le code est valide, et il ne remplace pas les tests en CI, les protections de fusion ou les permissions. Les formats et événements évoluent; vérifier le schéma actuel avant d’installer un hook. Comme plusieurs hooks correspondants peuvent s’exécuter ensemble, éviter les effets de bord en double.

## 8. Sous-agents et agents personnalisés

Les sous-agents sont utiles quand plusieurs analyses indépendantes peuvent avancer en parallèle : accessibilité, tests manquants, sécurité, documentation. L’agent principal distribue le travail puis rassemble les résultats. Cela prend plus de jetons et exige de vérifier les constats avant d’agir.

Pour une mission efficace, donner à chaque agent un sujet distinct, un périmètre, un mode lecture seule si souhaité, et un format de réponse fondé sur des preuves (fichier, constat, gravité). Les agents qui modifient les mêmes fichiers doivent se coordonner.

Dans Codex local, les agents personnalisés sont définis par des fichiers TOML, souvent sous `~/.codex/agents/` pour un usage personnel ou `.codex/agents/` pour le projet. Chaque fichier indique notamment `name`, `description` et `developer_instructions`; on peut régler le modèle, le raisonnement ou certaines capacités prises en charge. Les sous-agents héritent des permissions et des connexions de la session parente. Écrire « ne modifie aucun fichier » dans leurs instructions exprime une consigne, mais ne crée pas un bac à sable séparé.

Exemple minimal de rôle d’analyse :

```toml
name = "relecteur-tests"
description = "Cherche les risques de tests manquants sans modifier le projet."
developer_instructions = """
Reste en lecture seule. Cite les fichiers et les preuves observées.
Signale seulement les risques concrets et indique ce qui reste à vérifier.
"""
```

Pour les travaux ordinaires, un seul agent bien cadré est souvent plus simple. Utiliser plusieurs agents quand le travail est réellement divisible, pas pour multiplier les avis sur une tâche minuscule.

## 9. Plans, notes et autres documents

`README.md`, `CONTRIBUTING.md`, `SECURITY.md`, les documents d’architecture, `PLANS.md`, `GOALS.md` ou un journal de phase peuvent contenir des informations plus détaillées que `AGENTS.md`. Ce sont des conventions de projet : sauf mécanisme explicite, Codex ne les découvre pas toutes comme il découvre `AGENTS.md`. Dire dans une consigne durable ou dans le message : « lis `PLANS.md` avant de proposer les étapes ».

Pour un travail long, séparer les responsabilités aide à garder l’information claire :

- `AGENTS.md` : règles qui s’appliquent à beaucoup de tâches.
- `GOALS.md` : résultat visé et limites du projet.
- `PLANS.md` ou un plan d’exécution : étapes et dépendances.
- `harness/context/<phase>.md` : décisions et inconnues utiles pour une phase.
- `harness/build-log.md` : progression et preuves observées, si l’équipe en a besoin.
- Skill : procédure qui sera réutilisée sur d’autres demandes.

Ces fichiers sont des options, pas un kit obligatoire. Créer uniquement les documents utiles à la taille et au risque du projet. Les tâches planifiées et automatisations existent aussi sur certains clients : tester d’abord le déroulé à la main, préciser le périmètre, qui contrôle le résultat et comment arrêter la tâche. Une tâche programmée dit **quand**; un skill dit **comment**.

Ces conventions de découverte décrivent les clients Codex. Si vous construisez votre propre agent avec l’API ou l’Agents SDK, ne supposez pas qu’il charge `AGENTS.md` ou découvre les skills locaux automatiquement : l’application doit lui fournir les consignes et mettre les répertoires de skills à sa disposition.

## 10. Vérifier qu’une personnalisation fonctionne

Pour chaque mécanisme, vérifier son comportement réel dans le client concerné :

1. **Consignes** : demander à Codex quelles sources `AGENTS.md` il a chargées, puis tester une règle dans une nouvelle session.
2. **Skill** : le demander explicitement, vérifier une tâche où il doit s’activer et une où il doit rester inactif.
3. **Mémoire** : contrôler le réglage de mémoire du client et le contrôle `/memories`; ne pas conclure qu’un fait a été mémorisé sans le vérifier.
4. **Configuration et permissions** : examiner le profil actif et les réglages `/permissions`; ne pas déduire une permission d’une phrase dans `AGENTS.md`.
5. **MCP ou plugin** : inspecter les outils, l’éditeur, les accès demandés et les données envoyées; déconnecter ce qui n’est plus nécessaire.
6. **Hook** : vérifier sa définition, son approbation, le moment exact où il se déclenche et le résultat d’un essai sans risque.
7. **Sous-agent** : vérifier le rapport dans les fichiers et les preuves observées avant de modifier le projet.

Un changement de fichier de consignes ou de configuration peut nécessiter un nouveau lancement ou une nouvelle session pour que le client le recharge. Le comportement observé dans votre version est la preuve utile.

## 11. Mise à jour des supports de cours

À garder dans les exercices, avec ces précisions :

- « La règle la plus proche l’emporte » est un bon raccourci pédagogique, mais Codex assemble les consignes; une règle locale doit préciser clairement son exception.
- Un seul fichier de consignes est sélectionné **par dossier**, mais un dépôt peut en avoir plusieurs à différents niveaux. `AGENTS.override.md` remplace celui de son propre niveau.
- `AGENTS.md` ne verrouille pas le code; utiliser permissions, bac à sable, CI et protections de dépôt pour les contrôles techniques.
- Le chemin de skill d’équipe recommandé actuellement est `.agents/skills/<nom>/SKILL.md`; le skill doit avoir `name` et `description` dans son en-tête.
- La mémoire locale est facultative et désactivée par défaut dans la documentation consultée. Elle ne remplace pas les règles versionnées.
- La configuration `.codex/config.toml` du projet n’est appliquée que si ce projet est approuvé comme fiable.
- Un hook peut lancer une vérification, mais son résultat et sa portée doivent être observés; un hook n’est pas, à lui seul, une garantie de qualité ou de sécurité.

## Documentation officielle

- [Consignes de projet avec AGENTS.md](https://developers.openai.com/codex/guides/agents-md)
- [Créer et organiser des skills](https://developers.openai.com/codex/skills)
- [Mémoire locale Codex et mémoire ChatGPT](https://learn.chatgpt.com/docs/customization/memories)
- [Configuration de Codex](https://developers.openai.com/codex/config-basic)
- [Bac à sable et approbations](https://learn.chatgpt.com/docs/sandboxing)
- [Règles d’exécution des commandes](https://learn.chatgpt.com/docs/agent-configuration/rules)
- [Serveurs MCP](https://developers.openai.com/codex/mcp)
- [Hooks Codex](https://learn.chatgpt.com/docs/hooks)
- [Sous-agents et agents personnalisés](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [Architecture des plugins](https://developers.openai.com/plugins/concepts/plugins)
- [Règles de revue de code dans GitHub](https://learn.chatgpt.com/docs/third-party/github)
- [Skills dans l’API OpenAI](https://developers.openai.com/api/docs/guides/tools-skills)
- [Itérer sur un workflow de développement avec Codex](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex)
