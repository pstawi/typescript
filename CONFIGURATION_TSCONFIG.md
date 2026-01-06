# ⚙️ Configuration TypeScript pour le Jeu de Mémoire

## 📋 Configuration de Base (`tsconfig.json`)

Voici la configuration minimale et optimale pour faire fonctionner un projet typescript :

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ES2020",
    "lib": ["ES2020", "DOM"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## 🔍 Explication des Options Essentielles

### 1. **Options de Compilation**

#### `"target": "ES2020"`
- **Rôle** : Version JavaScript générée par le compilateur
- **Pourquoi** : ES2020 supporte les modules ES6 (`import/export`) utilisés dans le jeu
- **Alternative minimale** : `"ES2015"` (mais ES2020 est recommandé)

#### `"module": "ES2020"`
- **Rôle** : Système de modules utilisé
- **Pourquoi** : Le jeu utilise `import/export` (modules ES6), nécessaires pour le navigateur
- **⚠️ Important** : Doit correspondre à `target` pour éviter les problèmes

#### `"lib": ["ES2020", "DOM"]`
- **Rôle** : Types TypeScript disponibles
- **Pourquoi** :
  - `"ES2020"` : Types JavaScript modernes
  - `"DOM"` : **ESSENTIEL** pour `document`, `HTMLElement`, `addEventListener`, etc.
- **⚠️ Sans "DOM"** : Le jeu ne fonctionnera pas car les types DOM ne seront pas reconnus

### 2. **Options de Structure**

#### `"outDir": "./dist"`
- **Rôle** : Dossier de sortie des fichiers JavaScript compilés
- **Pourquoi** : Sépare le code source (`.ts`) du code compilé (`.js`)
- **Alternative** : `"./build"` ou `"./js"`

#### `"rootDir": "./src"`
- **Rôle** : Dossier racine des fichiers sources TypeScript
- **Pourquoi** : Structure claire : `src/` → `dist/`
- **⚠️ Important** : Doit correspondre à votre structure de dossiers

### 3. **Options de Modules**

#### `"moduleResolution": "node"`
- **Rôle** : Comment résoudre les imports (`import ... from './file.js'`)
- **Pourquoi** : Permet d'utiliser les imports avec extensions `.js` (nécessaire pour ES modules)
- **⚠️ Important** : Nécessaire pour que les imports fonctionnent dans le navigateur

#### `"esModuleInterop": true`
- **Rôle** : Compatibilité entre modules CommonJS et ES6
- **Pourquoi** : Permet d'importer des modules npm si nécessaire
- **Recommandé** : Toujours activé

#### `"resolveJsonModule": true`
- **Rôle** : Permet d'importer des fichiers JSON
- **Pourquoi** : Utile si vous voulez charger des configurations depuis JSON
- **Optionnel** : Peut être retiré si non utilisé

### 4. **Options de Strictesse (Recommandées)**

#### `"strict": true`
- **Rôle** : Active toutes les vérifications strictes
- **Pourquoi** : Détecte plus d'erreurs à la compilation
- **⚠️ Important** : Active automatiquement :
  - `noImplicitAny`
  - `strictNullChecks`
  - `strictFunctionTypes`
  - Et d'autres...

#### `"noImplicitAny": true`
- **Rôle** : Interdit les types `any` implicites
- **Pourquoi** : Force à typer toutes les variables
- **Exemple** :
  ```typescript
  // ❌ Erreur avec noImplicitAny
  function test(x) { return x; }
  
  // ✅ Correct
  function test(x: number): number { return x; }
  ```

#### `"strictNullChecks": true`
- **Rôle** : Vérifie les valeurs `null` et `undefined`
- **Pourquoi** : **ESSENTIEL** pour le jeu car `querySelector` peut retourner `null`
- **Exemple dans le jeu** :
  ```typescript
  const button = document.querySelector('[data-new-game]');
  // ⚠️ TypeScript sait que button peut être null
  if (button) {
    button.addEventListener('click', handler);
  }
  ```

#### `"strictFunctionTypes": true`
- **Rôle** : Vérification stricte des types de fonctions
- **Pourquoi** : Évite les erreurs de typage dans les callbacks
- **Exemple dans le jeu** : Les callbacks `onCardClick` sont typés strictement

### 5. **Options de Qualité de Code**

#### `"noUnusedLocals": true`
- **Rôle** : Erreur si une variable locale n'est pas utilisée
- **Pourquoi** : Nettoie le code, évite les variables inutiles

#### `"noUnusedParameters": true`
- **Rôle** : Erreur si un paramètre de fonction n'est pas utilisé
- **Pourquoi** : Force à utiliser tous les paramètres ou les préfixer avec `_`

#### `"noImplicitReturns": true`
- **Rôle** : Toutes les branches d'une fonction doivent retourner une valeur
- **Pourquoi** : Évite les retours manquants

#### `"noFallthroughCasesInSwitch": true`
- **Rôle** : Interdit les `case` sans `break`
- **Pourquoi** : Évite les bugs dans les switch

#### `"forceConsistentCasingInFileNames": true`
- **Rôle** : Force la cohérence de la casse dans les noms de fichiers
- **Pourquoi** : Évite les problèmes sur Linux/Mac vs Windows

#### `"skipLibCheck": true`
- **Rôle** : Ignore les erreurs dans les fichiers de déclaration (`.d.ts`)
- **Pourquoi** : Accélère la compilation, évite les erreurs des dépendances

### 6. **Options de Fichiers**

#### `"include": ["src/**/*"]`
- **Rôle** : Fichiers à compiler
- **Pourquoi** : Compile tous les fichiers `.ts` dans `src/` et sous-dossiers
- **Alternative** : `["src/**/*.ts"]` (plus explicite)

#### `"exclude": ["node_modules", "dist"]`
- **Rôle** : Fichiers à exclure
- **Pourquoi** :
  - `node_modules` : Dépendances npm (pas besoin de compiler)
  - `dist` : Fichiers déjà compilés (évite la double compilation)

## 🎯 Configuration Minimale pour le Jeu

Si vous voulez une configuration **minimale** qui fonctionne :

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ES2020",
    "lib": ["ES2020", "DOM"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "moduleResolution": "node"
  },
  "include": ["src/**/*"]
}
```

**Options minimales requises** :
- ✅ `target` + `module` : Pour les modules ES6
- ✅ `lib: ["DOM"]` : **ESSENTIEL** pour le DOM
- ✅ `outDir` + `rootDir` : Structure des fichiers
- ✅ `moduleResolution: "node"` : Pour résoudre les imports
- ✅ `strict: true` : Sécurité de base

## 📊 Comparaison : Minimal vs Recommandé

| Option | Minimal | Recommandé | Impact |
|-------|---------|------------|--------|
| `strict` | ✅ | ✅ | Détection d'erreurs |
| `strictNullChecks` | ✅ (via strict) | ✅ | **ESSENTIEL** pour DOM |
| `noUnusedLocals` | ❌ | ✅ | Qualité de code |
| `noUnusedParameters` | ❌ | ✅ | Qualité de code |
| `noImplicitReturns` | ❌ | ✅ | Prévention de bugs |

## ⚠️ Erreurs Courantes

### Erreur : "Cannot find name 'document'"
**Cause** : `"lib"` ne contient pas `"DOM"`  
**Solution** : Ajouter `"lib": ["ES2020", "DOM"]`

### Erreur : "Cannot find module './file.js'"
**Cause** : `moduleResolution` incorrect  
**Solution** : Ajouter `"moduleResolution": "node"`

### Erreur : "Object is possibly 'null'"
**Cause** : `strictNullChecks` activé (c'est normal !)  
**Solution** : Vérifier null avant utilisation :
```typescript
const button = document.querySelector('button');
if (button) {
  button.addEventListener('click', handler);
}
```

## 🎓 Résumé Pédagogique

**Configuration de base = 3 éléments essentiels** :

1. **Modules ES6** : `target: "ES2020"` + `module: "ES2020"`
2. **Types DOM** : `lib: ["DOM"]` (pour `document`, `HTMLElement`, etc.)
3. **Structure** : `outDir` + `rootDir` (organisation des fichiers)

**Tout le reste** (`strict`, `noUnusedLocals`, etc.) améliore la qualité et la sécurité du code, mais n'est pas strictement nécessaire pour que le jeu fonctionne.

---

**Configuration actuelle** : ✅ Optimale pour le développement et la production !

