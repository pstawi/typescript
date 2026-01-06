"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProduit = createProduit;
const produit_model_1 = require("../models/produit.model");
function createProduit(id, nom, description, prix) {
    return new produit_model_1.Produit(id, nom, description, prix);
}
//# sourceMappingURL=produit.service.js.map