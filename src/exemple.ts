// déclaration explicite de type
let nom: string = "stawikowski";

//inférence de type
let prenom: string = "pierre";

let age: any = 30;

// tableau

let tabString: string[] = ["pierre", "Lorelei", "opheline"];

let tabNumber: number[] = [1, 2, 3, 4, 5];

let tabAny: any[] = [1, "deux", true, 4];   

console.log(`Nom: ${nom}`);
console.log(`Prenom: ${prenom}`);
console.log(`Age: ${age}`);

console.log("Tableau de string: ");
tabString.forEach((element) => {
    console.log(element);
});

// fonction

export function bonjour(nom: string, prenom?: string): string {
    return `Bonjour ${prenom} ${nom}`;
}

console.log(bonjour(nom, prenom));

// objet

let personne: { nom: string; prenom: string; age: number } = {
    nom: "stawikowski",
    prenom: "pierre",
    age: 30
};

console.log(`Personne: ${personne.prenom} ${personne.nom}, Age: ${personne.age}`);

// interface

interface Utilisateur {
    nom: string;
    prenom: string;
    age?: number;
};

// class avec constructeur
class etudiant {
    constructor(public utilisateur: Utilisateur, public niveau: string) {

    }

    afficherInfo(): string {
        return `Etudiant: ${this.utilisateur.prenom} ${this.utilisateur.nom}, Niveau: ${this.niveau}`;
    }
}

// heritage

class eleve extends etudiant {
    constructor(utilisateur: Utilisateur, niveau: string, public classe: string) {
        super(utilisateur, niveau);
    }
}

// generique

export function afficherTableau<T>(tab: T[]): void {
    return tab.forEach((element) => {
        console.log(element);
    });
}