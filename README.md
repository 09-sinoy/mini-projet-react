# GestÉtud — Mini-projet React.js

Application de gestion des étudiants réalisée avec **React + Vite**, en composants fonctionnels et avec du CSS classique.

## 1. Configuration et lancement

### Prérequis
- Node.js 20.19 ou plus récent (ou Node.js 22.12 ou plus récent).
- Visual Studio Code (ou un autre éditeur).

Vérifier les installations dans le terminal :

```bash
node -v
npm -v
```

### Installer et démarrer

1. Décompresser le dossier `gestion-etudiants`.
2. Ouvrir ce dossier dans Visual Studio Code.
3. Ouvrir le terminal intégré (`Terminal > Nouveau terminal`).
4. Installer les dépendances :

```bash
npm install
```

5. Démarrer le serveur Vite :

```bash
npm run dev
```

6. Ouvrir dans le navigateur l'adresse affichée dans le terminal, généralement `http://localhost:5173`.

Pour vérifier la version de production :

```bash
npm run build
```

### Créer un projet Vite vide depuis zéro (méthode alternative)

Si tu souhaites refaire toi-même la création du projet au lieu d’utiliser le dossier déjà configuré, exécute :

```bash
npm create vite@latest gestion-etudiants -- --template react
cd gestion-etudiants
npm install
```

Ensuite, remplace les fichiers du dossier `src` par ceux fournis dans ce mini-projet, puis lance `npm run dev`.

## 2. Compte de démonstration

- **Email :** `admin@est.ma`
- **Mot de passe :** `admin123`

Ces identifiants sont ceux demandés dans le sujet du mini-projet. L'authentification est simulée : il n'y a ni serveur ni base de données.

## 3. Arborescence

```text
gestion-etudiants/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── AuthContext.jsx
    ├── components/
    │   ├── Login.jsx
    │   ├── Dashboard.jsx
    │   ├── Profil.jsx
    │   ├── ListeEtudiants.jsx
    │   ├── FormulaireEtudiant.jsx
    │   └── Statistiques.jsx
    └── data/
        └── etudiants.js
```

## 4. Fonctionnalités réalisées

- **Connexion :** formulaire contrôlé, vérification des identifiants et message d'erreur.
- **Dashboard :** menu latéral, navigation entre les pages, cartes de résumé et derniers étudiants.
- **Profil :** affichage et modification des informations de l'administrateur, avec Enregistrer et Annuler.
- **Consultation :** tableau des étudiants, recherche par nom/prénom, filtre DAI/DS, suppression et nombre de résultats.
- **Nouvel étudiant :** formulaire contrôlé, vérification des champs obligatoires et de l'âge, message de succès et réinitialisation.
- **Statistiques :** total, moyenne, âge minimum/maximum, pourcentages par filière et histogramme par âge.

## 5. Notions React utilisées

| Notion | Où la trouver ? | À quoi sert-elle ? |
|---|---|---|
| `useState` | App, Login, Dashboard et composants | Garder les données et les valeurs des formulaires. |
| `useContext` | App, Login, Dashboard et Profil | Lire l'utilisateur et les fonctions de connexion sans les passer par props. |
| `props` | Dashboard, ListeEtudiants, FormulaireEtudiant, Statistiques | Transmettre les étudiants et les fonctions entre composants. |
| `map()` | Dashboard, ListeEtudiants, Statistiques | Afficher les éléments d'un tableau. |
| `filter()` | App, Dashboard, ListeEtudiants, Statistiques | Filtrer ou compter les étudiants. |
| `reduce()` | Dashboard et Statistiques | Calculer l'âge moyen. |
| `onChange` / `onSubmit` | Login, Profil et FormulaireEtudiant | Lire les champs et traiter les formulaires. |

## 6. Comprendre le fonctionnement

1. `main.jsx` démarre React et entoure `App` avec `AuthProvider`.
2. `AuthContext.jsx` contient l'utilisateur connecté et les fonctions `login`, `logout` et `modifierUtilisateur`.
3. `App.jsx` vérifie si un utilisateur est connecté. Il contient aussi le tableau des étudiants dans un `useState` et les fonctions d'ajout/suppression.
4. `Dashboard.jsx` gère la page active. Selon le choix du menu, il affiche le composant demandé.
5. Les composants reçoivent les données nécessaires avec les props, sauf les informations de connexion qui sont lues avec `useContext`.

## 7. Scénario de démonstration orale (environ 5 minutes)

1. Montrer la page de connexion et tester une fois un mauvais mot de passe.
2. Se connecter avec le compte de démonstration.
3. Présenter les cartes du Dashboard et les derniers étudiants.
4. Ouvrir Profil, modifier le prénom, enregistrer, puis vérifier le nom affiché dans l'en-tête. Tester Annuler également.
5. Ouvrir Consultation, rechercher un étudiant, choisir une filière, puis supprimer un étudiant.
6. Ajouter un étudiant avec le formulaire et vérifier qu'il apparaît dans Consultation et Statistiques.
7. Présenter les statistiques, puis tester Déconnexion.

## 8. Important

Les étudiants et l'utilisateur restent en mémoire pendant l'utilisation. Comme demandé dans le sujet, **recharger la page réinitialise les données**. La sauvegarde avec `localStorage` est un bonus du sujet et n'a pas été ajoutée à cette version de base.

Le projet n'utilise aucune bibliothèque de composants UI ni bibliothèque de graphiques : l'interface est réalisée avec des composants React simples et `index.css`.
