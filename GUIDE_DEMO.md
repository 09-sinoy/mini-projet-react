# Aide pour comprendre et présenter le mini-projet

## Les fichiers à connaître en priorité

- `src/main.jsx` : point de départ de l'application. C'est ici qu'on place `AuthProvider` autour de `App`.
- `src/context/AuthContext.jsx` : partage les informations de l'administrateur connecté.
- `src/App.jsx` : garde la liste des étudiants et décide d'afficher Login ou Dashboard.
- `src/components/Dashboard.jsx` : affiche le menu et choisit le composant selon la page active.
- `src/data/etudiants.js` : contient les huit étudiants de départ.

## Explication simple des opérations principales

### Connexion
Le formulaire Login stocke l'email et le mot de passe avec `useState`. Lors de l'envoi, `login()` vérifie les deux valeurs. Si elles sont correctes, l'utilisateur est placé dans le contexte.

### Ajout
Le formulaire Nouvel étudiant récupère les valeurs. Après validation, il crée un objet étudiant et appelle `ajouterEtudiant()` reçu depuis App avec les props. App crée un nouveau tableau avec `[...etudiants, nouvelEtudiant]`.

### Suppression
La liste appelle `supprimerEtudiant(id)`. App crée un nouveau tableau avec `filter()` en conservant les étudiants dont l'identifiant est différent.

### Recherche et filtre
La liste utilise `filter()` pour garder les étudiants dont le nom/prénom correspond à la recherche et dont la filière correspond au choix.

### Statistiques
La moyenne est calculée avec `reduce()`. Les effectifs DAI et DS sont calculés avec `filter().length`. Les barres de progression utilisent une largeur exprimée en pourcentage.

## Questions que le professeur peut poser

**Pourquoi utiliser `useState` ?**
Pour conserver une valeur dans un composant et réafficher l'interface quand cette valeur change.

**Pourquoi utiliser `useContext` ?**
Pour partager l'utilisateur et les fonctions d'authentification entre plusieurs composants sans passer les mêmes props à chaque niveau.

**À quoi servent les props ?**
Elles permettent à un composant parent de transmettre des données ou des fonctions à un composant enfant.

**Pourquoi utiliser `key` avec `map()` ?**
Pour aider React à identifier chaque élément de la liste. Ici, on utilise `etudiant.id`.

**Pourquoi ne pas faire `etudiants.push(nouvelEtudiant)` ?**
Parce qu'il ne faut pas modifier directement le tableau stocké dans l'état. On crée un nouveau tableau avec le spread : `[...etudiants, nouvelEtudiant]`.

**Quelle est la différence entre `map()` et `filter()` ?**
`map()` transforme chaque élément pour produire un nouvel affichage ou tableau. `filter()` conserve seulement les éléments qui respectent une condition.

**À quoi sert `reduce()` dans ce projet ?**
À additionner les âges des étudiants pour calculer la moyenne.
