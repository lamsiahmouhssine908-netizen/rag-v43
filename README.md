# RAG V43 • Projet web éditable

Décompressez le dossier complet. Ouvrez index.html dans Chrome ou Edge. Gardez les sous-dossiers à côté du fichier. Pour un serveur local, lancez `python3 -m http.server 8000` depuis ce dossier puis ouvrez http://localhost:8000/.

## Repères pour les modifications

- js/slides.js contient les 37 scènes dans l’ordre de lecture. Chaque entrée contient le numéro, le type de scène et le contenu HTML. Conservez les attributs data-id pour les animations.
- css/presentation.css et css/intro.css contrôlent la mise en page et les styles.
- js/app.js pilote la caméra, les interactions, les sons procéduraux et les transitions. Cherchez film36 pour les trajets, runFinal pour le récapitulatif, exit43 pour la sortie et addNames42 pour les trois noms.
- js/media.js associe les images aux scènes et aux six démonstrations.
- assets/videos contient les MP4. La fin enchaîne recap.mp4 puis exit.mp4 puis la vue de l’EST. Les pistes dans assets/audio sont des copies pour le montage. Pour changer le son dans la présentation, remplacez la piste audio du MP4 correspondant.
- assets/models/EST.glb contient le modèle du campus. js/est-cache.js est sa copie générée pour la lecture hors ligne. Le lecteur attend la structure de maillage d’origine. Les trajets précalculés sont fournis en MP4. Les fichiers de création Blender et After Effects ne sont pas inclus.
- vendor/three.min.js contient Three.js. Les images et polices sont locales.

## Export

Lancez `python3 build.py` (Windows : `py build.py`) pour actualiser le cache GLB et produire dist/RAG-V43.html avec tous les médias intégrés. Aucun module externe requis. Pour publier la version modulaire, copiez index.html, assets, css, js et vendor ensemble.
