---
name: verifier-page
description: Vérifie la page du Carnet de courses avant livraison. À utiliser quand on demande de contrôler, valider ou livrer la page. Ne pas utiliser pour ajouter une fonction.
---

# Vérifier la page

1. Lance `node --test` et donne le résultat exact.
2. Vérifie dans `index.html` que chaque champ a une étiquette `label`.
3. Vérifie dans `app.js` que les données saisies passent par `textContent`, jamais par `innerHTML`.
4. Réponds avec un tableau : point vérifié, résultat, fichier.
5. Ne modifie aucun fichier.
