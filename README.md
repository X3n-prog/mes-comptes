# Mes comptes

Application de bureau pour tenir ses comptes personnels, mois par mois.

## Fonctions

- **Prélèvements et virements récurrents** : une base modifiable qui sert de modèle à chaque nouvelle feuille. La modifier ne change pas les feuilles déjà créées.
- **Paiement en plusieurs fois** : indiquez le nombre de mensualités, le montant de la 1ʳᵉ et celui des suivantes ; la ligne apparaît avec son numéro (2/4…) dès la feuille du mois en cours, même déjà créée, puis disparaît une fois la dernière payée.
- **Feuilles mensuelles** : une feuille par mois, enregistrée et consultable dans les archives.
- **Achats, salaires et autres revenus** à ajouter dans chaque feuille.
- **Solde prévisionnel de fin de mois**, **solde réel**, **écart** entre les deux, et report automatique en solde de départ du mois suivant.
- **Synthèse des dépenses par catégorie**.
- **Comptes de placement** : à ajouter, renommer ou supprimer, avec un solde de départ, des virements récurrents et des versements ou retraits manuels.
- **Personnalisation** : thèmes complets, couleurs (accent, bandeau, fond, texte), mode clair ou sombre, police, taille du texte, coins, espacement.
- **Sauvegarde** : export en fichier `.json` dans le dossier de votre choix, et import sur un autre PC.

## Installer (Windows)

Téléchargez l'un des deux fichiers depuis la page **Releases** du dépôt :

- `MesComptes-1.2.0-portable.exe` : se lance directement, sans installation.
- `MesComptes-1.2.0-installation.exe` : installe l'appli avec un raccourci.

Au démarrage, l'appli regarde si une version plus récente est disponible. La version installée peut la télécharger et l'installer après votre accord ; la version portable ouvre la page de téléchargement.

Windows peut afficher « Windows a protégé votre ordinateur », car l'appli n'est pas signée. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**.

## Où sont mes données ?

Sur votre ordinateur, dans le dossier de l'appli (`%APPDATA%\Mes comptes`). Pour changer de PC : **⚙ Paramètres → Exporter une sauvegarde**, puis **Importer une sauvegarde** sur le nouveau PC.

## Développer

Il faut [Node.js](https://nodejs.org) 20 ou plus récent.

```powershell
npm install
npm start
```

Pour fabriquer les `.exe` dans `dist/` :

```powershell
npm run dist
```

Toute l'interface est dans un seul fichier : `app/index.html`. `main.js` ouvre la fenêtre et cherche les mises à jour.

Pour publier une version, joignez à la Release (étiquette `vX.Y.Z`) les deux `.exe`, `latest.yml` et le fichier `.blockmap`, créés dans `dist/`. Sans `latest.yml`, l'appli ne détecte pas la mise à jour.
