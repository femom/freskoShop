// Le pont JS -> page
const sortie = document.querySelector("#sortie");
function afficher(html) {
  sortie.innerHTML += html;
}

// Catalogue de produits (nom, prix, categorie, stock)
const produits = [
  { nom: "Banane", prix: 800, categorie: "fruits", stock: 50 },
  { nom: "Mangue", prix: 1200, categorie: "fruits", stock: 0 },
  { nom: "Ananas", prix: 1500, categorie: "fruits", stock: 20 },
  { nom: "Tomate", prix: 600, categorie: "légumes", stock: 100 },
  { nom: "Oignon", prix: 500, categorie: "légumes", stock: 80 },
  { nom: "Piment", prix: 300, categorie: "légumes", stock: 0 },
  { nom: "Eau minérale", prix: 500, categorie: "boissons", stock: 200 },
  { nom: "Jus de gingembre", prix: 1000, categorie: "boissons", stock: 30 },
  { nom: "Riz (sac 5kg)", prix: 5000, categorie: "céréales", stock: 15 },
  { nom: "Farine de manioc", prix: 2000, categorie: "céréales", stock: 40 },
];

// Affiche une carte produit (déstructuration des propriétés en paramètre)
function afficherProduit({ nom, prix, categorie, stock }, enPromo = false) {
  const rupture = stock === 0;
  const prixAffiche = enPromo ? Math.round(prix * 0.9) : prix;

  afficher(`
    <div class="carte-produit">
      ${rupture ? '<span class="badge badge-rupture">Rupture de stock</span>' : ""}
      ${!rupture && enPromo ? '<span class="badge badge-promo">-10%</span>' : ""}
      <p class="nom-produit">${nom}</p>
      <p class="categorie-produit">${categorie}</p>
      <p class="prix-produit">
        ${enPromo ? `<span class="prix-barre">${prix} FCFA</span>` : ""}
        ${prixAffiche} FCFA
      </p>
    </div>
  `);
}

// reduce : calcule la valeur totale du stock d'une liste de produits
function valeurTotaleStock(liste) {
  return liste.reduce((total, produit) => total + produit.prix * produit.stock, 0);
}

// Met à jour l'encart de synthèse (nombre de produits affichés + valeur totale du stock)
function afficherSynthese(liste) {
  document.querySelector("#nombre-produits").textContent = liste.length;
  document.querySelector("#valeur-stock").textContent = `${valeurTotaleStock(liste).toLocaleString("fr-FR")} FCFA`;
}

// Réaffiche une liste de produits et met à jour la synthèse
function afficherCatalogue(liste, enPromo = false) {
  sortie.innerHTML = "";
  for (const produit of liste) {
    afficherProduit(produit, enPromo);
  }
  afficherSynthese(liste);
}

// find : trouve un produit par son nom exact
function trouverProduit(nomRecherche) {
  return produits.find((produit) => produit.nom === nomRecherche);
}

// filter : produits d'une catégorie donnée
function filtrerParCategorie(categorie) {
  const resultat = produits.filter((produit) => produit.categorie === categorie);
  afficherCatalogue(resultat);
}

// filter : produits en dessous ou égal à un prix donné
function filtrerParPrixMax(prixMax) {
  const resultat = produits.filter((produit) => produit.prix <= prixMax);
  afficherCatalogue(resultat);
}

// map : applique une réduction de 10 % sur tous les prix (spread pour copier chaque produit)
function afficherAvecReduction() {
  const produitsReduits = produits.map((produit) => ({ ...produit }));
  afficherCatalogue(produitsReduits, true);
}

// sort : trie par prix croissant ou décroissant (spread pour ne pas modifier le tableau original)
function trierParPrix(ordre) {
  const copie = [...produits];
  if (ordre === "croissant") {
    copie.sort((a, b) => a.prix - b.prix);
  } else {
    copie.sort((a, b) => b.prix - a.prix);
  }
  afficherCatalogue(copie);
}

// Affichage initial : tout le catalogue
afficherCatalogue(produits);

