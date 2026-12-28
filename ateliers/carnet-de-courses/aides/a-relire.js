// Exercice de relecture : ce fichier contient deux erreurs volontaires.
// Ne pas le charger dans index.html ou dans app.js.
function remplirLigne(ligne, article) {
  // Problème 1 : le nom saisi est interprété comme du HTML.
  ligne.innerHTML = `<span class="nom">${article.nom}</span>`;

  const etat = article.achete ? "Acheté" : "À acheter";
  ligne.innerHTML += `<span class="etat">${etat}</span>`;

  // Problème 2 : la classe est ajoutée même si l'article n'est pas acheté.
  ligne.classList.add("achete");
}

if (typeof module !== "undefined") {
  module.exports = { remplirLigne };
}
