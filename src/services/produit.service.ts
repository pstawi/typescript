import { Produit } from "../models/produit.model";

export function createProduit(id: number, nom: string, description: string, prix: number): Produit {
    return new Produit(id, nom, description, prix);
}