"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const produit_service_1 = require("./services/produit.service");
const utilisateur_service_1 = require("./services/utilisateur.service");
const produit = (0, produit_service_1.createProduit)(1, "Ordinateur Portable", "Un ordinateur portable performant", 1200);
const utilisateur = (0, utilisateur_service_1.createUtilisateur)(1, "Dupont", "Jean", "jean.dupont@example.com");
console.log(`Utilisateur: ${utilisateur.prenom} ${utilisateur.nom}, Email: ${utilisateur.email}`);
console.log(produit.afficherInfo());
//# sourceMappingURL=index.js.map