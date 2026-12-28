# Pack de 50 prompts de développement

Choisis un prompt, remplace les éléments entre crochets et enlève les choix qui ne te concernent pas. Avant une tâche qui écrit dans le dépôt, lis les consignes du projet, vérifie le dossier et protège les changements déjà présents. Donne une commande de test qui existe vraiment dans le projet. Si le besoin est bloquant ou contradictoire, pose une question courte avant de modifier.

Les résultats changent selon le projet et la version de Codex. Ces prompts donnent une bonne structure; ils ne remplacent ni les tests, ni la revue du code.

## A. Comprendre un projet

### 01. Carte du projet

> Je découvre [PROJET]. Lis les consignes et le README, puis regarde les dossiers principaux sans rien modifier. Fais une carte courte : rôle de chaque dossier, point d’entrée, composants importants, tests et commandes de vérification. Pour chaque fait, cite le chemin du fichier. Signale les zones que tu n’as pas pu confirmer. Termine par trois questions qu’un nouveau développeur devrait savoir résoudre.

### 02. Suivre un parcours utilisateur

> Suis le parcours suivant dans [PROJET] : [ACTION DE L’UTILISATEUR]. Pars de la page ou de l’entrée [FICHIER], puis suis les fonctions jusqu’au résultat visible ou stocké. Cite les fichiers et fonctions dans l’ordre. Distingue ce que tu as lu de ce que tu supposes. Ne modifie rien. Propose un test qui vérifierait le parcours.

### 03. Expliquer une fonction

> Explique [FONCTION] dans [FICHIER] avec des mots simples. Décris ses entrées, son résultat, ses effets secondaires et les erreurs possibles. Donne un exemple concret avec [EXEMPLE FICTIF]. Cite les lignes utiles. Si une autre fonction est nécessaire pour comprendre le comportement, suis son appel et indique pourquoi.

### 04. Trouver les commandes du projet

> Lis le README, les fichiers de configuration et les scripts de [PROJET]. Fais un tableau avec commande, objectif, moment où l’utiliser et résultat attendu. N’invente aucune commande. Sépare les commandes de démarrage, de test, de formatage et de livraison. Signale toute commande qui pourrait supprimer, publier ou envoyer des données.

### 05. Repérer le chemin d’une donnée

> Dans [PROJET], suis la donnée [NOM DE LA DONNÉE] depuis sa saisie jusqu’à son affichage ou son stockage. Indique où elle est validée, transformée et rendue. Cherche les endroits où elle pourrait être perdue ou affichée de façon incorrecte. Ne modifie rien. Donne deux tests utiles avec des valeurs fictives.

## B. Diagnostiquer et corriger un bug

### 06. Reproduire sans corriger

> Le bug apparaît quand [ÉTAPES EXACTES]. Le résultat actuel est [RÉSULTAT ACTUEL], mais j’attends [RÉSULTAT ATTENDU]. Lis les fichiers concernés et dis si tu peux le reproduire. Ne change rien. Donne la commande ou les actions de navigateur nécessaires, puis cite le fichier et la condition probablement en cause. Distingue les faits des hypothèses.

### 07. Diagnostiquer une erreur

> Voici le message exact : [COLLER L’ERREUR]. Il apparaît après [ACTION]. Lis les fichiers liés et explique la cause probable en français simple. Ne corrige rien et ne masque pas l’erreur. Donne une vérification qui permettrait de distinguer cette cause d’une autre, puis indique le changement minimal à envisager.

### 08. Écrire un test rouge

> Ajoute un test de régression pour [BUG]. Cas d’entrée : [ENTRÉE]. Résultat attendu : [RÉSULTAT]. Modifie seulement [FICHIER DE TEST]. Lance [COMMANDE CIBLÉE] et rapporte pourquoi le test échoue. Ne corrige pas encore le code de production. Si le test échoue pour une erreur de configuration au lieu du bug, explique ce blocage.

### 09. Corriger le bug au plus petit endroit

> Corrige [BUG] dans [FICHIER] en gardant les comportements déjà vérifiés. Utilise le test de régression [NOM DU TEST]. Fais le changement le plus petit qui répond au besoin. Lance d’abord le test ciblé, puis [SUITE DE TESTS]. Relis le diff. À la fin, donne les fichiers modifiés et les résultats réellement observés.

### 10. Chercher un bug intermittent

> Le problème apparaît parfois : [DESCRIPTION]. Ne change rien. Cherche d’abord les différences entre les cas qui réussissent et ceux qui échouent : ordre, données, date, réseau ou état conservé. Liste les preuves présentes dans le code ou les journaux. Propose une façon reproductible de l’observer et un test stable qui ne dépend pas d’une attente arbitraire.

## C. Ajouter une fonction

### 11. Préparer un plan de fonction

> Objectif : [FONCTION]. Utilisateur : [PUBLIC]. Contexte : [FICHIERS OU COMPORTEMENT EXISTANT]. Contraintes : [STYLE, OUTILS, SÉCURITÉ]. Terminé quand : [CRITÈRES]. Avant de coder, lis le code et les tests proches, puis propose un plan avec fichiers, étapes, cas limites et vérifications. Attends ma validation du plan avant de modifier.

### 12. Ajouter une validation de formulaire

> Ajoute une validation pour [CHAMP] dans [FORMULAIRE]. Valeurs acceptées : [RÈGLES]. Valeurs refusées : [RÈGLES]. Affiche un message compréhensible près du champ, conserve les valeurs utiles et associe le message au champ pour les technologies d’assistance. Ne change pas les autres champs. Ajoute des tests pour valeur valide, vide et incorrecte, puis vérifie la page au clavier.

### 13. Ajouter une suppression sûre

> Ajoute une action pour supprimer [ÉLÉMENT] dans [COMPOSANT]. L’action ne doit toucher qu’à l’élément choisi. Demande une confirmation claire; Annuler ne change rien. Garde une action utilisable au clavier et un nom accessible. Mets à jour le total ou les compteurs concernés. Ajoute les tests de confirmation, d’annulation et de liste vide, puis essaie le parcours dans le navigateur.

### 14. Ajouter un filtre

> Ajoute les filtres [OPTIONS] à [LISTE]. Dis comment chaque élément est classé et ce qui se passe si aucun élément ne correspond. Le filtre ne doit pas détruire les données de départ. Préserve l’ordre attendu. Ajoute un test par option, un cas sans résultat et un cas avec liste vide. Vérifie que le filtre fonctionne aussi au clavier et annonce le nombre de résultats si c’est utile.

### 15. Garder l’état après rechargement

> Enregistre [ÉTAT] entre deux ouvertures de [PAGE]. Inspecte d’abord le code existant et choisis le stockage déjà adapté au projet. N’enregistre pas de secret ou de donnée personnelle. Gère un stockage vide ou invalide sans bloquer la page. Ajoute des tests de chargement, de sauvegarde et de retour à zéro. Explique comment effacer les données conservées.

## D. Écrire de meilleurs tests

### 16. Faire une matrice de tests

> Pour [FONCTION], propose une matrice : cas, entrée, résultat attendu, type de test et raison. Couvre le chemin normal, les limites, les entrées invalides et les erreurs utiles. Ne modifie pas les fichiers. Appuie-toi sur les règles du projet; marque les règles qui ne sont pas encore décidées au lieu de les inventer.

### 17. Écrire des tests unitaires lisibles

> Ajoute des tests unitaires pour [FONCTION] dans [FICHIER DE TEST]. Utilise les outils déjà présents. Chaque test doit vérifier un comportement, avoir un nom qui se comprend et utiliser des données fictives. Couvre [CAS 1], [CAS 2] et [CAS 3]. Ne change pas le code de production. Lance la commande ciblée et résume les résultats.

### 18. Tester un parcours complet

> Écris un test d’intégration pour [PARCOURS UTILISATEUR]. Prépare les données dans le test et nettoie-les à la fin. Vérifie les actions dans l’ordre et le résultat visible. N’utilise ni vrai compte, ni vrai service externe, ni donnée réelle. Réutilise les outils déjà configurés. Lance le test seul, puis la suite concernée.

### 19. Tester les limites

> Pour [FONCTION], identifie les valeurs juste en dessous, à la limite et juste au-dessus de [LIMITE]. Ajoute les tests manquants sans changer les règles métier. Si une valeur attendue n’est pas définie, explique le choix possible et demande une décision. Lance les tests et indique quel cas détecterait une erreur de comparaison.

### 20. Vérifier que les tests détectent une régression

> Regarde les tests de [FONCTION]. Fais une analyse sans modifier le code : quelle petite faute réaliste pourrait rendre le comportement faux tout en laissant les tests passer ? Donne un exemple précis et le test qui devrait le détecter. Si je valide, ajoute ce test, montre d’abord son échec, puis restaure le code et confirme que la suite passe.

## E. Interface, accessibilité et expérience

### 21. Améliorer l’accessibilité d’un formulaire

> Relis [FICHIER HTML] et [FICHIER JS] pour le formulaire [NOM]. Vérifie les labels, les messages d’erreur, l’ordre clavier, le focus et les noms accessibles des boutons. Ne change pas les couleurs ou les textes sans expliquer le besoin. Fais une liste priorisée avec fichier et exemple. Après validation, corrige les problèmes les plus importants et vérifie au clavier.

### 22. Rendre une page utilisable sur mobile

> Rends [PAGE] utilisable sur petit écran sans dégrader l’ordinateur. Inspecte d’abord les styles et les composants concernés. Garde le contenu et l’ordre de lecture. Évite le défilement horizontal. Vérifie au moins [LARGEUR MOBILE] et [LARGEUR ORDINATEUR]. Donne une capture ou une description du résultat, puis lance les vérifications disponibles.

### 23. Améliorer l’utilisation au clavier

> Vérifie le parcours de [PAGE] sans souris. Teste Tab, Maj+Tab, Entrée, Espace et Échap quand ils sont pertinents. Le focus doit être visible, suivre un ordre logique et ne pas rester bloqué. Corrige seulement [ZONE]. Ne remplace pas un élément HTML natif par un bouton fait de texte. Rapporte les étapes testées et les points non vérifiés.

### 24. Afficher des saisies sans exécuter du HTML

> Cherche où [SAISIE UTILISATEUR] est affichée dans [FICHIERS]. Vérifie si elle est traitée comme du texte ou interprétée comme du HTML. Reproduis le problème avec la chaîne fictive [EXEMPLE INOFFENSIF]. Corrige en utilisant la méthode sûre adaptée au framework. Ajoute un test ou une vérification qui montre que le texte s’affiche sans créer d’élément actif.

### 25. Clarifier les erreurs visibles

> Pour [FORMULAIRE OU ACTION], améliore les messages d’erreur sans cacher la cause. Les messages doivent dire ce qui s’est passé et comment continuer, sans révéler de détail secret. Garde les erreurs techniques dans les journaux prévus. Ajoute des vérifications pour succès, erreur de saisie et panne [SERVICE]. Vérifie que chaque message est lisible et associé à l’action.

## F. Relecture et sécurité

### 26. Relire un diff

> Relis seulement le diff de [BRANCHE OU FICHIERS]. Cherche des bugs, régressions, cas limites absents et problèmes d’accessibilité. Ne modifie rien. Pour chaque constat, donne gravité, fichier, ligne, scénario déclencheur et preuve. Ne liste pas les préférences de style. Si tu ne trouves pas de problème, dis ce que tu as réellement relu et les limites de la revue.

### 27. Faire une revue de sécurité ciblée

> Analyse [FONCTION OU DIFF] pour [RISQUES CONCRETS]. Cherche les entrées non fiables, les droits trop larges, les secrets, les appels externes et les erreurs qui exposent des données. Ne teste pas un système réel et ne modifie rien. Donne les constats vérifiables, leur impact, un exemple sans donnée sensible et une correction possible.

### 28. Vérifier les risques de XSS

> Dans [PAGE OU COMPOSANT], suis les valeurs saisies jusqu’à leur affichage. Repère les usages dangereux d’innerHTML, d’insertion de HTML ou d’URL. Utilise uniquement l’exemple fictif [CHAÎNE]. Ne modifie rien pour l’instant. Cite chaque point et propose un changement sûr, puis un test qui prouve que le contenu reste du texte.

### 29. Vérifier la confidentialité

> Pour [PARCOURS], indique quelles données sont saisies, conservées, envoyées ou affichées. Ne lis pas de fichiers de secrets et ne copie pas de vraie donnée. Compare les flux avec [RÈGLE DE CONFIDENTIALITÉ]. Signale les données qui ne semblent pas nécessaires. Donne les fichiers concernés et une proposition de réduction des données.

### 30. Examiner une dépendance avant ajout

> Le besoin est [BESOIN]. Cherche d’abord si les dépendances existantes peuvent le couvrir. Si une nouvelle dépendance semble nécessaire, présente sa fonction, sa licence, son entretien, son poids, ses accès et les risques. Ne l’installe pas. Donne une option sans dépendance et la commande de vérification de licence ou de vulnérabilité disponible dans le projet.

## G. Refactoriser et améliorer le code

### 31. Refactoriser sans changer le résultat

> Refactorise [FONCTION OU FICHIER] pour [RAISON]. Le comportement visible doit rester identique. Lis les tests actuels avant de commencer. Ne combine pas la refactorisation avec une nouvelle fonction ou une mise à jour de dépendance. Lance la suite avant et après. Résume les changements de structure et toute zone qui n’est pas couverte.

### 32. Séparer logique et affichage

> Dans [FICHIER], sépare [CALCUL OU RÈGLE] de l’affichage sans modifier le parcours utilisateur. Repère les fonctions déjà testables et les dépendances au DOM ou à l’environnement. Déplace seulement ce qui apporte un test plus simple. Ajoute des tests à la logique, lance la suite et vérifie la page dans le navigateur.

### 33. Chercher une lenteur avec des preuves

> La lenteur apparaît pendant [ACTION] sur [TAILLE DES DONNÉES]. Ne propose pas d’optimisation au hasard. Mesure ou repère d’abord le chemin coûteux avec les outils déjà disponibles. Donne une mesure avant, le coût probable et une petite amélioration. Après mon accord, change une chose, puis compare sur les mêmes données et vérifie les tests.

### 34. Corriger une course asynchrone

> [ACTION] renvoie parfois un résultat ancien ou désordonné. Examine l’ordre des appels asynchrones, les changements d’écran et les conditions d’annulation. Donne un scénario reproductible sans réseau réel. Propose un test déterministe avec des réponses contrôlées. Ne corrige pas avant de montrer la cause probable et les fichiers concernés.

### 35. Préparer une migration technique

> Prépare la migration de [OUTIL OU VERSION] vers [CIBLE]. Inspecte les versions, usages, scripts, contraintes et tests actuels. Ne modifie rien. Fais un plan par étapes, liste les incompatibilités probables, les sauvegardes utiles, les tests de validation et la méthode de retour arrière. Sépare les faits du dépôt des points à vérifier dans la documentation officielle.

## H. Documentation et travail d’équipe

### 36. Mettre à jour le README

> Mets à jour le README pour [LECTEUR] qui veut [TÂCHE]. Vérifie les commandes dans les fichiers du projet. Ajoute les prérequis, l’installation, le lancement, les tests, les exemples et les erreurs courantes utiles. Ne prétends pas qu’une commande fonctionne sans preuve. Garde les sections non touchées et relis chaque lien local.

### 37. Documenter une fonction ou une API

> Documente [FONCTION OU ENDPOINT] pour une personne qui ne l’a jamais utilisé. Vérifie dans le code les paramètres, valeurs par défaut, résultats et erreurs. Ajoute un exemple avec des données fictives. Ne promets pas un comportement absent. Signale toute règle qui n’est pas clairement définie et demande une décision.

### 38. Rédiger une décision technique

> Prépare une note de décision sur [CHOIX]. Compare [OPTION A], [OPTION B] et [OPTION C] selon coût, simplicité, sécurité, entretien et compatibilité avec le projet. Lis les contraintes existantes. Recommande une option avec ses limites. N’implémente rien. Termine par les faits qui pourraient faire changer la décision.

### 39. Préparer une personne qui rejoint le projet

> Écris un guide de première heure pour un nouveau développeur sur [PROJET]. Lis le README, les scripts, les consignes et l’arborescence. Explique comment ouvrir, lancer, tester et repérer les fichiers importants. Utilise des mots simples. Vérifie chaque commande et lien. Marque clairement ce qui dépend d’un accès ou d’un outil non fourni.

### 40. Écrire les notes de version

> À partir des changements Git entre [VERSION A] et [VERSION B], prépare des notes de version pour [PUBLIC]. Regroupe les nouveautés, corrections et changements incompatibles. Ne cite que les changements présents dans le diff ou les commits. Ne publie rien. Ajoute les migrations à faire et les points qui restent à confirmer.

## I. Agents, skills et contexte

### 41. Créer un AGENTS.md de projet

> Propose un AGENTS.md court pour [PROJET]. Lis les consignes existantes, le README, les tests et les scripts. Ajoute seulement les règles stables : but, architecture utile, commandes exactes, conventions, limites et définition de terminé. N’ajoute pas de préférence personnelle ou de règle déjà imposée ailleurs. Montre le brouillon avant de le créer et cite les sources de chaque commande.

### 42. Créer un skill réutilisable

> Crée un skill nommé [NOM] pour [TÂCHE RÉPÉTÉE]. Décris dans la description quand l’utiliser et quand ne pas l’utiliser. Le skill doit lire [SOURCES], suivre [ÉTAPES], vérifier [CRITÈRES] et rendre [FORMAT]. Ajoute un script seulement si une vérification mécanique le nécessite. Propose un cas où le skill doit se lancer et un cas où il ne doit pas se lancer.

### 43. Préparer le contexte pour la prochaine session

> Résume le travail sur [TÂCHE] pour une nouvelle conversation. Lis l’état Git, le diff, les tests et les notes utiles. Donne l’objectif, les décisions prises, les fichiers importants, les commandes lancées avec leurs résultats, les blocages et la prochaine action. Marque ce qui est une hypothèse. N’ajoute aucun secret ni détail qui n’aidera pas à reprendre.

### 44. Diviser le travail entre sous-agents

> Prépare une analyse de [TÂCHE] avec [NOMBRE] sous-agents indépendants. Attribue à chacun un sujet et un périmètre de fichiers séparés. Demande un rapport avec preuves et chemins. Ne leur donne pas des modifications qui se chevauchent. Attends tous les rapports, vérifie les constats dans le dépôt et rassemble-les dans [FORMAT]. Ne lance pas les changements avant la synthèse.

### 45. Vérifier une connexion MCP

> Je veux utiliser [SERVEUR MCP] pour [BESOIN]. Lis la documentation officielle et la configuration présente. Avant de le connecter, indique les outils exposés, les données qui peuvent être envoyées, les permissions et les actions d’écriture possibles. Ne mets aucun secret dans le dépôt. Propose la commande d’ajout, une vérification sans écriture et la commande pour retirer le serveur.

## J. Vérifier et livrer

### 46. Faire un contrôle avant commit

> Avant un commit pour [CHANGEMENT], vérifie git status, le diff, les fichiers ajoutés et les fichiers oubliés. Lance [TESTS] et [VÉRIFICATION] si ces commandes existent. Ne crée pas le commit. Signale les données sensibles, fichiers générés, changements hors sujet et commandes non exécutées. Donne une liste courte : prêt, à corriger, à décider.

### 47. Préparer une intégration continue

> Propose un workflow GitHub Actions pour lancer [COMMANDE DE TEST] sur [VERSION DE RUNTIME] lors d’une pull request et d’un push. Lis les fichiers du projet et le README avant d’écrire le YAML. N’ajoute pas d’étape de déploiement, de secret ou de publication. Explique ce qui sera exécuté, quand, et comment lire le résultat. Vérifie la syntaxe disponible dans le projet.

### 48. Évaluer si une version peut sortir

> Évalue la préparation de [VERSION]. Vérifie les critères métier, les tests, le build, le README, les changements incompatibles et les points de sécurité pertinents. Ne publie rien et ne crée pas de tag. Rends un tableau contrôle, preuve, résultat, blocage. Indique les commandes que tu as réellement lancées et les vérifications manuelles encore nécessaires.

### 49. Préparer un retour arrière

> Prépare une méthode de retour arrière pour [CHANGEMENT OU LIVRAISON]. Lis le diff, les migrations et les données concernées. N’exécute aucune commande de restauration. Explique comment reconnaître qu’il faut revenir en arrière, les commandes exactes à utiliser après validation humaine et ce qu’elles effaceraient. Donne une méthode de vérification après restauration.

### 50. Résoudre un incident de production

> L’incident est [SYMPTÔME] depuis [HEURE OU VERSION]. Commence par rassembler les faits et les journaux autorisés, sans lire de secrets ni modifier le service. Donne une chronologie, les utilisateurs touchés, les changements récents et les hypothèses séparées des preuves. Propose les vérifications les moins risquées, puis un plan de correction et de retour arrière. N’exécute aucune action en production.

## Après avoir utilisé un prompt

1. Vérifie que Codex a lu le bon projet et les bonnes consignes.
2. Relis les fichiers modifiés et le diff.
3. Lance les tests demandés et regarde leur sortie.
4. Vérifie les parcours visibles dans le navigateur quand l’interface change.
5. Ajuste le prompt si un critère manque; ne copie pas une réponse non vérifiée dans la documentation.


