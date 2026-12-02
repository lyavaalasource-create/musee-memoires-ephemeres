# Musée des mémoires éphémères

Prototype jouable d'un musée virtuel explorable, construit à partir des documents fournis.

## Démarrer en local

Le jeu utilise uniquement HTML, CSS et JavaScript natifs. Il faut toutefois le servir depuis un petit serveur HTTP (les navigateurs bloquent parfois `fetch()` sur `file://`).

### Option Python
Dans le dossier `musee-memoires-ephemeres`, exécuter :

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

### Option VS Code
Ouvrir le dossier et lancer `index.html` avec l'extension Live Server.

## Publier gratuitement

### GitHub Pages
1. Créer un dépôt GitHub public.
2. Ajouter tous les fichiers de ce dossier à la racine du dépôt.
3. Dans **Settings → Pages**, choisir **Deploy from a branch**.
4. Choisir la branche `main` et le dossier `/ (root)`, puis enregistrer.
5. GitHub fournit une adresse publique de la forme `https://<pseudo>.github.io/<nom-du-depot>/`.

Le jeu est autonome côté visiteur : aucun compte ni fichier privé du projet n'est nécessaire pour jouer. La publication doit être effectuée depuis le compte GitHub du propriétaire du projet.

## Commandes

- Souris : glisser dans la scène pour changer de regard.
- Flèches gauche / droite : regarder autour de soi.
- Portes : entrer dans une salle reliée.
- Plan : choisir directement une salle.
- Survol ou clic sur un objet : ouvrir son cartel.
- `M` : ouvrir le plan.
- `H` : revenir au Grand Hall.
- `Échap` : fermer le panneau actif.

## Données documentaires

`assets/collections.json` contient 132 références extraites de `liste_memorielle_par_type.docx` :
- 88 entrées de spectacles vivants ;
- 29 concerts ;
- 11 films préférés ;
- 4 films les plus détestés.

Les entrées sont conservées sans réduction des collections de films. Les descriptions, réserves et sources sont reprises du document. Lorsqu'une information manque, l'interface affiche « Information non renseignée ».

## Référence architecturale

Le plan architectural transmis est inclus dans `assets/plan-architectural.png` et sert de plan interactif de navigation. La disposition des salles est organisée selon les ailes, les cours intérieures et les espaces complémentaires indiqués sur ce plan.

## Limites de cette première version

Cette livraison est une première version jouable en 2,5D : décor architectural stylisé, déplacement de regard par glissement, portes, plan cliquable, cartels et progression locale. Elle n'est pas encore une visite photographique 360° ni un environnement 3D libre avec collisions physiques. Les objets sont des représentations symboliques interactives ; les scénographies spécifiques devront être affinées à partir des planches du moodboard et validées salle par salle.
