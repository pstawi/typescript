"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Produit = void 0;
class Produit {
    constructor(id, nom, description, prix) {
        this.id = id;
        this.nom = nom;
        this.description = description;
        this.prix = prix;
    }
    afficherInfo() {
        return `Produit: ${this.nom}, Description: ${this.description}, Prix: ${this.prix}€`;
    }
}
exports.Produit = Produit;
//# sourceMappingURL=produit.model.js.map