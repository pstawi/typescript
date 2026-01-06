# 📚 Cours TypeScript - Pour Débutants

## 📖 Table des Matières

1. [Introduction et Historique](#1-introduction-et-historique)
2. [Pourquoi TypeScript ?](#2-pourquoi-typescript)
3. [Installation et Premiers Pas](#3-installation-et-premiers-pas)
4. [Les Types de Base](#4-les-types-de-base)
5. [Interfaces et Types Personnalisés](#5-interfaces-et-types-personnalisés)
6. [Fonctions Typées](#6-fonctions-typées)
7. [Classes et Objets](#7-classes-et-objets)
8. [Génériques](#8-génériques)
9. [Utilisation Pratique](#9-utilisation-pratique)
10. [Exercices Pratiques](#10-exercices-pratiques)

---

## 1. Introduction et Historique

### 🕐 L'Histoire de TypeScript

#### 2010-2012 : Le Contexte

**JavaScript** était le seul langage pour le web côté client. Mais il avait des limitations :

- ❌ Pas de vérification de types
- ❌ Erreurs découvertes seulement à l'exécution
- ❌ Difficile de maintenir de gros projets
- ❌ Pas d'autocomplétion fiable

Les développeurs utilisaient des outils comme **JSDoc** pour documenter les types, mais ce n'était pas vérifié automatiquement.

#### 2012 : Naissance de TypeScript

**Microsoft** (Anders Hejlsberg, créateur de C#) lance TypeScript le **1er octobre 2012**.

**Objectif** : Créer un "sur-ensemble" de JavaScript qui ajoute :
- ✅ Vérification de types statique
- ✅ Compilation vers JavaScript standard
- ✅ Compatibilité totale avec JavaScript existant

**Philosophie** : "JavaScript qui scale" (JavaScript qui peut grandir)

#### 2013-2014 : Adoption Progressive

- TypeScript 0.9 : Support des génériques
- Adoption par des projets open-source
- Intégration dans les éditeurs (VS Code)

#### 2014-2016 : Maturité

- TypeScript 1.0 : Version stable
- Adoption par Angular (Google)
- Support des modules ES6

#### 2017-2020 : Standard de l'Industrie

- TypeScript 2.0+ : Types stricts, null safety
- Adoption massive : React, Vue, Node.js
- TypeScript devient un standard pour les projets JavaScript

#### 2020-Aujourd'hui : Évolution Continue

- TypeScript 4.0+ : Améliorations continues
- Utilisé par des millions de développeurs
- Support natif dans la plupart des frameworks

### 📊 Statistiques d'Adoption

- **2023** : TypeScript est dans le top 5 des langages les plus populaires
- **GitHub** : Plus de 10 millions de dépôts utilisent TypeScript
- **npm** : Plus de 30% des packages ont des types TypeScript

### 🎯 Pourquoi TypeScript a Réussi ?

1. **Compatibilité** : Tout code JavaScript est du TypeScript valide
2. **Progressive** : Vous pouvez adopter TypeScript progressivement
3. **Outils** : Excellente intégration avec les éditeurs
4. **Communauté** : Large communauté et support

---

## 2. Pourquoi TypeScript ?

### 🐛 Problèmes du JavaScript "Pur"

#### Exemple 1 : Erreurs Découvertes Trop Tard

```javascript
// ❌ JavaScript - Erreur découverte à l'exécution
function calculerAge(anneeNaissance) {
  return 2024 - anneeNaissance;
}

const age = calculerAge("1990"); // Oups, string au lieu de number !
console.log(age); // "2024-1990" = "34" (string, pas number !)
console.log(age + 5); // "345" au lieu de 39 ! 💥
```

**Problème** : L'erreur n'est découverte qu'à l'exécution, peut-être des mois après !

#### Exemple 2 : Propriétés Inexistantes

```javascript
// ❌ JavaScript - Pas d'erreur avant l'exécution
const utilisateur = {
  nom: "Jean",
  age: 25
};

console.log(utilisateur.nom); // ✅ OK
console.log(utilisateur.prenom); // undefined (pas d'erreur !)
console.log(utilisateur.age.toUpperCase()); // 💥 ERREUR : toUpperCase n'existe pas sur number
```

**Problème** : Pas d'avertissement avant d'exécuter le code !

#### Exemple 3 : Refactoring Dangereux

```javascript
// ❌ JavaScript - Refactoring risqué
function creerUtilisateur(nom, age) {
  return { nom: nom, age: age };
}

// Plus tard, vous renommez "nom" en "name"
function creerUtilisateur(name, age) {
  return { name: name, age: age };
}

// Mais vous oubliez de changer partout !
console.log(utilisateur.nom); // undefined ! 💥
```

**Problème** : Impossible de trouver toutes les utilisations automatiquement.

### ✅ Solutions TypeScript

#### Exemple 1 : Détection Immédiate

```typescript
// ✅ TypeScript - Erreur détectée immédiatement
function calculerAge(anneeNaissance: number): number {
  return 2024 - anneeNaissance;
}

const age = calculerAge("1990"); 
// ❌ Erreur IMMÉDIATE : "Argument of type 'string' is not assignable to parameter of type 'number'"
```

**Avantage** : L'éditeur vous alerte avant même de sauvegarder !

#### Exemple 2 : Autocomplétion Intelligente

```typescript
// ✅ TypeScript - Autocomplétion et vérification
interface Utilisateur {
  nom: string;
  age: number;
}

const utilisateur: Utilisateur = {
  nom: "Jean",
  age: 25
};

console.log(utilisateur.nom); // ✅ OK
console.log(utilisateur.prenom); 
// ❌ Erreur : "Property 'prenom' does not exist on type 'Utilisateur'"

console.log(utilisateur.age.toUpperCase()); 
// ❌ Erreur : "Property 'toUpperCase' does not exist on type 'number'"
```

**Avantage** : L'éditeur vous guide et prévient les erreurs !

#### Exemple 3 : Refactoring Sécurisé

```typescript
// ✅ TypeScript - Refactoring sécurisé
interface Utilisateur {
  name: string; // Renommé de "nom" à "name"
  age: number;
}

function creerUtilisateur(name: string, age: number): Utilisateur {
  return { name: name, age: age };
}

// TypeScript trouve TOUTES les utilisations de "nom" !
console.log(utilisateur.nom); 
// ❌ Erreur : "Property 'nom' does not exist. Did you mean 'name'?"
```

**Avantage** : TypeScript trouve toutes les utilisations à modifier !

---

## 3. Installation et Premiers Pas

### 📦 Installation

#### Option 1 : Installation Globale

```bash
npm install -g typescript
```

#### Option 2 : Installation Locale (Recommandé)

```bash
npm install --save-dev typescript
```

### 🚀 Premier Programme TypeScript

#### Étape 1 : Créer un fichier `hello.ts`

```typescript
// hello.ts
function direBonjour(nom: string): void {
  console.log(`Bonjour, ${nom} !`);
}

direBonjour("TypeScript");
```

#### Étape 2 : Compiler

```bash
tsc hello.ts
```

Cela crée `hello.js` :

```javascript
function direBonjour(nom) {
    console.log(`Bonjour, ${nom} !`);
}
direBonjour("TypeScript");
```

#### Étape 3 : Exécuter

```bash
node hello.js
```

### ⚙️ Configuration : tsconfig.json

Créez un fichier `tsconfig.json` à la racine :

```json
{
  "compilerOptions": {
    "target": "ES2020",        // Version JavaScript générée
    "module": "ES2020",        // Système de modules
    "strict": true,            // Mode strict (recommandé)
    "outDir": "./dist",        // Dossier de sortie
    "rootDir": "./src"         // Dossier source
  },
  "include": ["src/**/*"],     // Fichiers à compiler
  "exclude": ["node_modules"]  // Fichiers à ignorer
}
```

**Options importantes** :
- `strict: true` : Active toutes les vérifications strictes
- `target` : Version JavaScript cible
- `outDir` : Où mettre les fichiers compilés

---

## 4. Les Types de Base

### 🔢 Types Primitifs

TypeScript a les mêmes types primitifs que JavaScript, mais avec vérification :

```typescript
// Nombres
let age: number = 25;
let prix: number = 19.99;

// Chaînes de caractères
let nom: string = "Jean";
let message: string = `Bonjour, ${nom}`;

// Booléens
let estActif: boolean = true;
let estComplet: boolean = false;

// Null et Undefined
let valeur: null = null;
let nonDefini: undefined = undefined;
```

### 📝 Inférence de Types

TypeScript peut **deviner** le type automatiquement :

```typescript
// TypeScript infère que age est number
let age = 25; // type: number

// TypeScript infère que nom est string
let nom = "Jean"; // type: string

// Vous n'avez pas besoin de spécifier le type !
```

**Règle** : Spécifiez le type seulement si nécessaire (paramètres de fonction, retour de fonction).

### 🔀 Types Union

Un type peut être **plusieurs choses** :

```typescript
// id peut être string OU number
let id: string | number = "abc123";
id = 123; // ✅ OK aussi

// status peut être l'une de ces valeurs
let status: "en_attente" | "en_cours" | "termine" = "en_attente";
status = "en_cours"; // ✅ OK
status = "erreur"; // ❌ Erreur : "erreur" n'est pas dans les valeurs possibles
```

**Cas d'usage** : Quand une variable peut avoir plusieurs types.

### 📦 Tableaux

```typescript
// Tableau de nombres
let nombres: number[] = [1, 2, 3, 4, 5];

// Tableau de strings
let noms: string[] = ["Jean", "Marie", "Pierre"];

// Syntaxe alternative
let ages: Array<number> = [25, 30, 35];
```

### 🗝️ Objets

```typescript
// Objet typé
let utilisateur: { nom: string; age: number } = {
  nom: "Jean",
  age: 25
};

// Modifier
utilisateur.nom = "Marie"; // ✅ OK
utilisateur.age = "trente"; // ❌ Erreur : age doit être number
```

**Note** : On préfère utiliser des **interfaces** pour les objets (voir section 5).

### 🎯 Type `any` (À Éviter !)

```typescript
// any = n'importe quel type (désactive la vérification)
let donnee: any = "texte";
donnee = 123; // ✅ OK (mais pas recommandé !)
donnee = true; // ✅ OK (mais pas recommandé !)
```

**⚠️ Attention** : `any` désactive la vérification de types. À éviter sauf cas exceptionnel !

### 🚫 Type `unknown` (Meilleur que `any`)

```typescript
// unknown = type inconnu (plus sûr que any)
let donnee: unknown = "texte";

// Vous devez vérifier le type avant utilisation
if (typeof donnee === "string") {
  console.log(donnee.toUpperCase()); // ✅ OK maintenant
}
```

**Avantage** : Force la vérification avant utilisation.

---

## 5. Interfaces et Types Personnalisés

### 📋 Interfaces

Une **interface** définit la **structure** d'un objet :

```typescript
// Définition de l'interface
interface Utilisateur {
  nom: string;
  age: number;
  email: string;
}

// Utilisation
const utilisateur: Utilisateur = {
  nom: "Jean",
  age: 25,
  email: "jean@example.com"
};

// ❌ Erreur : propriété manquante
const utilisateur2: Utilisateur = {
  nom: "Marie",
  age: 30
  // email manquant !
};

// ❌ Erreur : propriété incorrecte
const utilisateur3: Utilisateur = {
  nom: "Pierre",
  age: "trente", // ❌ age doit être number
  email: "pierre@example.com"
};
```

**Avantage** : Contrat clair que tous les objets doivent respecter.

### 🔧 Propriétés Optionnelles

```typescript
interface Utilisateur {
  nom: string;
  age: number;
  email?: string; // ? = optionnel
  telephone?: string; // optionnel aussi
}

const utilisateur1: Utilisateur = {
  nom: "Jean",
  age: 25
  // email et telephone optionnels, pas d'erreur
};

const utilisateur2: Utilisateur = {
  nom: "Marie",
  age: 30,
  email: "marie@example.com"
  // telephone toujours optionnel
};
```

### 🔒 Propriétés en Lecture Seule

```typescript
interface Configuration {
  readonly apiUrl: string; // Ne peut pas être modifié après création
  readonly version: string;
  timeout: number; // Peut être modifié
}

const config: Configuration = {
  apiUrl: "https://api.example.com",
  version: "1.0.0",
  timeout: 5000
};

config.apiUrl = "https://autre.com"; // ❌ Erreur : readonly
config.timeout = 10000; // ✅ OK
```

### 🔄 Extension d'Interfaces

```typescript
// Interface de base
interface Animal {
  nom: string;
  age: number;
}

// Interface étendue
interface Chien extends Animal {
  race: string;
  aboyer(): void;
}

const monChien: Chien = {
  nom: "Rex",
  age: 3,
  race: "Labrador",
  aboyer: () => console.log("Wouf !")
};
```

### 🏷️ Types Personnalisés (Type Aliases)

```typescript
// Créer un alias de type
type ID = string | number;
type Status = "en_attente" | "en_cours" | "termine";

// Utilisation
let identifiant: ID = "abc123";
identifiant = 456; // ✅ OK aussi

let statut: Status = "en_attente";
statut = "termine"; // ✅ OK
statut = "erreur"; // ❌ Erreur
```

**Différence Interface vs Type** :
- **Interface** : Pour les objets, peut être étendue
- **Type** : Plus flexible, peut être union, intersection, etc.

---

## 6. Fonctions Typées

### ✍️ Fonctions avec Types

```typescript
// Fonction avec types explicites
function additionner(a: number, b: number): number {
  return a + b;
}

// Appel
const resultat = additionner(5, 3); // ✅ OK
const erreur = additionner("5", 3); // ❌ Erreur : "5" n'est pas number
```

### 🎯 Paramètres Optionnels

```typescript
function saluer(nom: string, titre?: string): string {
  if (titre) {
    return `Bonjour, ${titre} ${nom} !`;
  }
  return `Bonjour, ${nom} !`;
}

saluer("Jean"); // ✅ "Bonjour, Jean !"
saluer("Marie", "Mme"); // ✅ "Bonjour, Mme Marie !"
```

### 🔢 Paramètres par Défaut

```typescript
function multiplier(a: number, b: number = 2): number {
  return a * b;
}

multiplier(5); // ✅ 10 (b = 2 par défaut)
multiplier(5, 3); // ✅ 15
```

### 📤 Fonctions qui ne Retournent Rien

```typescript
function afficherMessage(message: string): void {
  console.log(message);
  // Pas de return
}

// void = ne retourne rien
```

### 🎯 Fonctions Fléchées Typées

```typescript
// Fonction normale
function carre(x: number): number {
  return x * x;
}

// Fonction fléchée
const carre2 = (x: number): number => x * x;

// Fonction fléchée avec plusieurs lignes
const calculer = (a: number, b: number): number => {
  const somme = a + b;
  return somme * 2;
};
```

### 🔄 Fonctions comme Paramètres

```typescript
// Fonction qui prend une fonction en paramètre
function appliquerOperation(
  a: number, 
  b: number, 
  operation: (x: number, y: number) => number
): number {
  return operation(a, b);
}

// Utilisation
const resultat1 = appliquerOperation(5, 3, (x, y) => x + y); // 8
const resultat2 = appliquerOperation(5, 3, (x, y) => x * y); // 15
```

---

## 7. Classes et Objets

### 🏗️ Classes Typées

```typescript
class Personne {
  // Propriétés typées
  nom: string;
  age: number;
  private email: string; // private = accessible seulement dans la classe

  // Constructeur
  constructor(nom: string, age: number, email: string) {
    this.nom = nom;
    this.age = age;
    this.email = email;
  }

  // Méthode typée
  saluer(): string {
    return `Bonjour, je suis ${this.nom} et j'ai ${this.age} ans.`;
  }

  // Méthode privée
  private obtenirEmail(): string {
    return this.email;
  }
}

// Utilisation
const personne = new Personne("Jean", 25, "jean@example.com");
console.log(personne.saluer()); // ✅ OK
console.log(personne.email); // ❌ Erreur : email est private
```

### 🔐 Modificateurs d'Accès

```typescript
class Exemple {
  public publicProp: string;      // Accessible partout (défaut)
  private privateProp: string;    // Accessible seulement dans la classe
  protected protectedProp: string; // Accessible dans la classe et sous-classes
}
```

### 🔄 Héritage

```typescript
// Classe de base
class Animal {
  nom: string;
  
  constructor(nom: string) {
    this.nom = nom;
  }
  
  faireDuBruit(): string {
    return "Bruit générique";
  }
}

// Classe dérivée
class Chien extends Animal {
  race: string;
  
  constructor(nom: string, race: string) {
    super(nom); // Appelle le constructeur parent
    this.race = race;
  }
  
  // Surcharge de méthode
  faireDuBruit(): string {
    return "Wouf !";
  }
}

const chien = new Chien("Rex", "Labrador");
console.log(chien.faireDuBruit()); // "Wouf !"
```

---

## 8. Génériques

### 🎲 Qu'est-ce qu'un Générique ?

Les **génériques** permettent de créer des fonctions/classes qui fonctionnent avec **n'importe quel type**.

### 📦 Exemple Simple

```typescript
// ❌ Sans générique (limité)
function obtenirPremierElement(tableau: number[]): number {
  return tableau[0];
}

// ✅ Avec générique (flexible)
function obtenirPremierElement<T>(tableau: T[]): T {
  return tableau[0];
}

// Utilisation
const premierNombre = obtenirPremierElement([1, 2, 3]); // Type: number
const premierNom = obtenirPremierElement(["Jean", "Marie"]); // Type: string
```

**Avantage** : Une seule fonction pour tous les types !

### 🏗️ Classes Génériques

```typescript
// Classe générique pour une pile
class Pile<T> {
  private elements: T[] = [];
  
  empiler(element: T): void {
    this.elements.push(element);
  }
  
  depiler(): T | undefined {
    return this.elements.pop();
  }
}

// Utilisation
const pileNombres = new Pile<number>();
pileNombres.empiler(1);
pileNombres.empiler(2);
const nombre = pileNombres.depiler(); // Type: number | undefined

const pileNoms = new Pile<string>();
pileNoms.empiler("Jean");
const nom = pileNoms.depiler(); // Type: string | undefined
```

---

## 9. Utilisation Pratique

### 🎯 Cas d'Usage Réels

#### 1. Validation de Données

```typescript
interface DonneesFormulaire {
  email: string;
  age: number;
  accepteCGU: boolean;
}

function validerFormulaire(donnees: DonneesFormulaire): boolean {
  // TypeScript garantit que donnees a les bonnes propriétés
  if (!donnees.email.includes("@")) {
    return false;
  }
  if (donnees.age < 18) {
    return false;
  }
  return donnees.accepteCGU;
}
```

#### 2. API et Données Externes

```typescript
interface ReponseAPI {
  utilisateurs: Utilisateur[];
  total: number;
}

async function chargerUtilisateurs(): Promise<ReponseAPI> {
  const reponse = await fetch("/api/utilisateurs");
  const donnees: ReponseAPI = await reponse.json();
  return donnees;
}
```

#### 3. Gestion d'Événements DOM

```typescript
function gererClic(bouton: HTMLButtonElement, callback: () => void): void {
  bouton.addEventListener("click", callback);
}

const bouton = document.querySelector("button") as HTMLButtonElement;
gererClic(bouton, () => {
  console.log("Clic !");
});
```

### 🛠️ Outils et Éditeurs

#### VS Code (Recommandé)

- Autocomplétion intelligente
- Détection d'erreurs en temps réel
- Refactoring automatique
- Navigation dans le code

#### Extensions Utiles

- **TypeScript** (intégré)
- **ESLint** : Linting
- **Prettier** : Formatage

### 📚 Ressources

- **Documentation officielle** : https://www.typescriptlang.org/docs/
- **Playground** : https://www.typescriptlang.org/play
- **Handbook** : Guide complet en ligne

---


