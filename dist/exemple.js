"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bonjour = bonjour;
exports.afficherTableau = afficherTableau;
// déclaration explicite de type
let nom = "stawikowski";
//inférence de type
let prenom = "pierre";
let age = 30;
// tableau
let tabString = ["pierre", "Lorelei", "opheline"];
let tabNumber = [1, 2, 3, 4, 5];
let tabAny = [1, "deux", true, 4];
console.log(`Nom: ${nom}`);
console.log(`Prenom: ${prenom}`);
console.log(`Age: ${age}`);
console.log("Tableau de string: ");
tabString.forEach((element) => {
    console.log(element);
});
// fonction
function bonjour(nom, prenom) {
    return `Bonjour ${prenom} ${nom}`;
}
console.log(bonjour(nom, prenom));
// objet
let personne = {
    nom: "stawikowski",
    prenom: "pierre",
    age: 30
};
console.log(`Personne: ${personne.prenom} ${personne.nom}, Age: ${personne.age}`);
;
// class avec constructeur
class etudiant {
    constructor(utilisateur, niveau) {
        this.utilisateur = utilisateur;
        this.niveau = niveau;
    }
    afficherInfo() {
        return `Etudiant: ${this.utilisateur.prenom} ${this.utilisateur.nom}, Niveau: ${this.niveau}`;
    }
}
// heritage
class eleve extends etudiant {
    constructor(utilisateur, niveau, classe) {
        super(utilisateur, niveau);
        this.classe = classe;
    }
}
// generique
function afficherTableau(tab) {
    return tab.forEach((element) => {
        console.log(element);
    });
}
//# sourceMappingURL=exemple.js.map