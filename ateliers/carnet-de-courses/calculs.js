// Les calculs, séparés de l'affichage pour pouvoir les tester.

// Additionne le prix de tous les articles.
function calculerTotal(articles) {
  let total = 0;
  for (const article of articles) {
    total = total + article.prix;
  }
  return total;
}

// Transforme 3.5 en "3,50 €".
function formaterPrix(montant) {
  return montant.toFixed(2).replace(".", ",") + " €";
}

// Permet aux tests (Node.js) d'utiliser ces fonctions.
if (typeof module !== "undefined") {
  module.exports = { calculerTotal, formaterPrix };
}
