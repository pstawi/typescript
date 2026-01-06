export class Produit {
    constructor(
        public id: number,
        public nom: string,
        public description: string,
        public prix: number
    ) {}

    afficherInfo(): string {
        return `Produit: ${this.nom}, Description: ${this.description}, Prix: ${this.prix}€`;
    }
}