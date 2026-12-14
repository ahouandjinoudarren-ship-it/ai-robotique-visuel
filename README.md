# ai-robotique-visuel

IA spécialisée dans l'architecture de projets robotiques et la génération d'images/vidéos à partir de texte.

## Objectifs du projet

1. **Architecture & Schémas robotiques :** conception modulaire de systèmes embarqués, cartes de commande, capteurs, actionneurs et câblage.
2. **Génération visuelle (Image & Vidéo) :** création de visuels techniques, rendus de prototypes et animations à partir de descriptions textuelles, avec une ambition de génération vidéo pouvant atteindre environ 30 minutes.

## Page d'accueil

La première interface du projet est une page d'accueil responsive en HTML, CSS et JavaScript natifs. Elle présente les deux domaines de l'IA et un aperçu interactif des modes Architecture, Image et Vidéo.

Pour la visualiser, ouvrez `index.html` dans un navigateur. Les polices Manrope et DM Mono sont chargées depuis Google Fonts ; des polices système sont utilisées en remplacement si nécessaire.

## Prototype d'architecture

Dans l'onglet **Architecture**, décrivez la mission de votre robot pour obtenir une première proposition organisée : commande, capteurs, actionneurs, alimentation, connexions, sécurité et questions à clarifier. La proposition est construite localement à partir de règles simples; aucun service IA distant ni aucune clé API n'est utilisé à ce stade. Le texte saisi reste dans le navigateur et n'est pas envoyé à un serveur. Le résultat est une piste de réflexion non certifiée, à faire vérifier avant toute réalisation.

Le prototype est chargé par `script.js` et ses styles sont dans `architecture.css`. Les onglets Image et Vidéo restent des aperçus visuels, pas des fonctions de génération.

## Structure prévue

* `index.html`, `styles.css`, `script.js`, `architecture.css` — page d'accueil, interactions et prototype d'architecture.
* `docs/` — documentation technique, fiches composants et notes d'architecture.
* `robotique/` — schémas matériels, diagrammes de connexion et code embarqué.
* `media_gen/` — prompts, configurations et scripts pour la génération d'images et de vidéos.
* `scripts/` — outils d'automatisation et utilitaires Python.
