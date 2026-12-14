# Grimoire de l'année (PWA)

Tracker annuel façon bullet journal : une grille de 12 mois sur 31 jours par habitude, avec une case à colorier par jour.
L'appli s'installe sur l'écran d'accueil et fonctionne hors connexion.

## Contenu

- `index.html` : l'application complète
- `manifest.webmanifest` : nom, icônes et couleurs pour l'installation
- `sw.js` : service worker qui met l'appli en cache pour le mode hors connexion
- `icons/` : les icônes de l'appli
- `fonts/` : les polices hébergées avec l'appli

## Mettre en ligne gratuitement avec GitHub Pages

1. Crée un compte sur github.com si tu n'en as pas.
2. Crée un nouveau dépôt public (bouton « New »), par exemple `grimoire`.
3. Sur la page du dépôt, clique sur « Add file », puis « Upload files ».
4. Fais glisser **le contenu** du dossier (`index.html`, `manifest.webmanifest`, `sw.js`, `LISEZMOI.md` et les dossiers `icons` et `fonts`), puis clique sur « Commit changes ».
5. Va dans « Settings », puis « Pages ». Dans « Branch », choisis `main` et le dossier `/ (root)`, puis clique sur « Save ».
6. Une à deux minutes plus tard, l'appli est en ligne à l'adresse `https://TON-PSEUDO.github.io/grimoire/`.

Autre option : sur app.netlify.com/drop, il suffit de glisser le dossier entier.

## L'installer sur ton téléphone

- **Android (Chrome)** : ouvre l'adresse, puis touche le bouton « Installer l'appli » ou passe par le menu ⋮ et choisis « Ajouter à l'écran d'accueil ».
- **iPhone (Safari)** : ouvre l'adresse, touche le bouton Partager, puis « Sur l'écran d'accueil ».

## Tes données

- Les données sont enregistrées **dans le navigateur de l'appareil**. Elles ne passent par aucun serveur.
- Elles ne se synchronisent pas entre ton téléphone et ton ordinateur. Pour les transférer, utilise « Sauvegarde », puis « Exporter » et « Importer ».
- Exporte une sauvegarde de temps en temps. Si tu effaces les données du navigateur ou désinstalles l'appli, tu perds tes grilles.
- Pour récupérer ce que tu as déjà rempli dans la version Claude : ouvre « Sauvegarde » dans cette version, touche « Copier », puis colle le texte dans « Sauvegarde » de la PWA et touche « Importer le texte collé ».

## Tester sur ton ordinateur

Le service worker ne marche pas si tu ouvres le fichier en double-cliquant dessus. Il faut passer par un petit serveur local :

```
cd grimoire
python3 -m http.server 8000
```

Ouvre ensuite http://localhost:8000.

## Mettre à jour l'appli

Après une modification des fichiers, change `VERSION` en haut de `sw.js` (par exemple `grimoire-v2`) pour que les téléphones récupèrent la nouvelle version.
