# Catalogue de produits avec filtres

Projet réalisé dans le cadre de la **Semaine 8 — Objets, Tableaux & Méthodes** (niveau Intermédiaire) du parcours Fullstack **Akieni Academy** (Cohorte 2 — 2026).

## Description

Un catalogue de 10 produits manipulé avec les méthodes fonctionnelles des tableaux (`map`, `filter`, `reduce`, `find`, `sort`), restitué dans une grille responsive sans media query.

## Fonctionnement

- `afficherProduit(produit, enPromo)` affiche une carte produit (badge rupture de stock ou promo)
- `afficherCatalogue(liste, enPromo)` réaffiche une liste de produits et met à jour la synthèse
- `valeurTotaleStock(liste)` — **reduce** : calcule la valeur totale du stock affiché
- `trouverProduit(nom)` — **find** : retrouve un produit par son nom
- `filtrerParCategorie(categorie)` / `filtrerParPrixMax(prixMax)` — **filter**
- `afficherAvecReduction()` — **map** : applique -10 % sur tous les prix
- `trierParPrix(ordre)` — **sort** : trie par prix croissant ou décroissant

La barre de filtres (boutons + champ de prix) est en maquette : les fonctions se testent directement dans le code (voir le bas de `catalogue.js`), les boutons seront branchés en S10.

## Compétences JavaScript travaillées

- Méthodes `map`, `filter`, `reduce`, `find`
- Déstructuration et spread operator
- Tri de tableaux (`sort`)

## Structure du projet

```
catalogue-produits/
├── index.html
├── style.css
├── catalogue.js
└── README.md
```

## Auteur

Ferol EBATA-MOMBOULI — [github.com/femom](https://github.com/femom)
