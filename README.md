# Le Produit Scalaire — Présentation Interactive

Présentation web autonome en **HTML / CSS / JavaScript** destinée aux élèves de **Première Spécialité Mathématiques** (Chapitre 7 : *Produit scalaire et calcul vectoriel*).

Elle introduit le produit scalaire par une approche **jeux vidéo** (détection de champ de vision d'un garde et éclairage 3D par loi de Lambert) tout en suivant strictement la progression du cours :

$$
\vec{u}\cdot\vec{v} = \|\vec{u}\|\times\|\vec{v}\|\times\cos(\vec{u}\,,\vec{v}) = xx' + yy'
$$

## Contenu de la présentation (8 diapositives)

1. **Accueil** : Page de titre avec animation radar vectorielle et aperçu des 4 expressions du produit scalaire.
2. **Le défi : Jeu d'infiltration** : Intuition du signe de $\vec{u}\cdot\vec{v}$ avant toute formule à travers 3 cartes cliquables (angle aigu $45^\circ$, angle droit $90^\circ$, angle obtus $135^\circ$).
3. **Expression 1 : Norme & Formule trigonométrique (§1.1–1.2)** : Rappel sur la norme, définition officielle, règle du signe, cas particuliers (vecteurs colinéaires, carré scalaire) et exemple du cours interactif.
4. **Laboratoire interactif : Radar du garde & Éclairage 3D** :
   * **Mode A (Infiltration)** : Déplacement du joueur à la souris ou au doigt autour du garde, affichage en direct des normes, de l'angle, de $\cos(\vec{u}\,,\vec{v})$, du produit scalaire et option d'affichage du projeté orthogonal $H$.
   * **Mode B (Éclairage 3D)** : Simulation de la loi de Lambert ($\max(0, \vec{n}\cdot\vec{L})$) avec luminosité dynamique d'un mur.
5. **Expression 2 : Avec le projeté orthogonal (§1.3)** : Visualisation interactive des deux cas du cours ($H \in [AB)$ et $H \notin [AB)$) et exemple du rectangle $ABCD$.
6. **Expression 3 : En repère orthonormé (§1.4 & §2.2)** : Formule analytique $xx' + yy'$, critère d'orthogonalité, méthode de calcul d'angle et mini-calculateur interactif avec repère SVG temps réel et préréglages du cours.
7. **Normes, Choix de la méthode & Applications (§1.5)** : Expressions avec les normes, tableau de synthèse pour choisir la bonne méthode et 3 applications concrètes (moteurs 3D, travail d'une force en physique, IA & recommandation).
8. **Défi flash & Prolongement Python (§1.4)** : 3 mini-défis à correction cliquable et console interactive exécutant les fonctions `produit_scalaire` et `angle` du cours.

## Fonctionnalités

* **Fichier unique autonome** (`index.html`) : aucune compilation ni serveur backend requis.
* **Rendu mathématique éditorial** via [KaTeX](https://katex.org/).
* **Conçu pour la vidéoprojection** : mode **clair / sombre**, mode **plein écran** (`F`) et mise en page adaptée sans débordement.
* **Navigation fluide** : flèches du clavier (`←` / `→`), barre `Espace`, touches `Origine` / `Fin`, boutons de navigation ou balayage tactile (swipe).

## Déploiement sur GitHub Pages

1. Déposez le fichier `index.html` et ce `README.md` à la racine de votre dépôt GitHub.
2. Ouvrez l'onglet **Settings** (Paramètres) du dépôt, puis **Pages** dans le menu latéral.
3. Dans **Build and deployment** :
   * **Source** : `Deploy from a branch`
   * **Branch** : sélectionnez `main` et le dossier `/ (root)`, puis cliquez sur **Save**.
4. Après quelques instants, la présentation est accessible à l'adresse :
   `https://<votre-identifiant>.github.io/<nom-du-depot>/`

## Utilisation en local

Téléchargez ou clonez le dépôt, puis ouvrez directement `index.html` dans n'importe quel navigateur moderne (Firefox, Chrome, Edge, Safari).

*(Une connexion Internet est uniquement nécessaire pour charger les polices Google Fonts, Tailwind CSS et KaTeX via CDN.)*
---

## Modifier la page

`styles.css` contient les classes Tailwind compilées. Après l'ajout d'une classe nouvelle dans `index.html`, le reconstruire :

    npx tailwindcss@3.4.17 -c outils/tailwind.config.js -i outils/styles-source.css -o styles.css --minify
