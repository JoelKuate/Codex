// Lancer : node --test
const test = require("node:test");
const assert = require("node:assert");
const { calculerTotal, formaterPrix } = require("../calculs.js");

test("une liste vide coûte 0", () => {
  assert.equal(calculerTotal([]), 0);
});

test("un seul article", () => {
  assert.equal(calculerTotal([{ nom: "Pain", quantite: 1, prix: 2.5 }]), 2.5);
});

test("le prix est écrit à la française", () => {
  assert.equal(formaterPrix(3.5), "3,50 €");
});
