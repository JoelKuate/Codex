// L'affichage et les actions de l'utilisateur.

// La liste des articles, vide au départ.
const articles = [];

// On récupère les éléments de la page.
const formulaire = document.querySelector("#formulaire");
const liste = document.querySelector("#liste");
const total = document.querySelector("#total");

// Redessine toute la liste.
function afficher() {
  liste.innerHTML = "";
  for (const article of articles) {
    const ligne = document.createElement("li");
    // textContent affiche du texte, jamais du code HTML.
    ligne.textContent = `${article.quantite} x ${article.nom} (${formaterPrix(article.prix)})`;
    liste.append(ligne);
  }
  total.textContent = formaterPrix(calculerTotal(articles));
}

// Quand on clique sur « Ajouter ».
formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault(); // empêche la page de se recharger
  articles.push({
    nom: document.querySelector("#nom").value,
    quantite: Number(document.querySelector("#quantite").value),
    prix: Number(document.querySelector("#prix").value),
  });
  formulaire.reset();
  afficher();
});

afficher();
