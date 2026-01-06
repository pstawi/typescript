import { createProduit } from "./services/produit.service";
import { createUtilisateur } from "./services/utilisateur.service";


const produit = createProduit(1, "Ordinateur Portable", "Un ordinateur portable performant", 1200);


const utilisateur = createUtilisateur(1, "Dupont", "Jean", "jean.dupont@example.com");
console.log(`Utilisateur: ${utilisateur.prenom} ${utilisateur.nom}, Email: ${utilisateur.email}`);

console.log(produit.afficherInfo());