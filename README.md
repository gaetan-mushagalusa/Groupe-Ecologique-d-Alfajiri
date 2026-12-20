# Groupe Écologique d'Alfajiri (G.E.A.)

Site officiel du Groupe Écologique d'Alfajiri, communauté scolaire engagée dans la sensibilisation, l'action écologique et la protection de l'environnement.

## Site web

Ce projet est un site **statique** construit en HTML, CSS et JavaScript natifs. Il ne nécessite ni serveur applicatif, ni base de données, ni installation de dépendances.

## Structure attendue

```text
.
├── index.html
├── 404.html
├── render.yaml
├── README.md
├── .gitignore
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    ├── img/
    └── docs/
```

Les dossiers `assets/img/` et `assets/docs/` contiennent les images, le logo et les documents PDF utilisés par le site. Conserver leurs noms et leurs chemins : les pages y font référence directement.

## Déploiement sur Render

Le dépôt est préparé pour Render Static Sites avec le Blueprint `render.yaml`.

1. Ouvrir le tableau de bord Render.
2. Choisir **New → Blueprint** (ou **New → Static Site**).
3. Connecter le dépôt `gaetan-mushagalusa/Groupe-Ecologique-d-Alfajiri`.
4. Choisir la branche `main`.
5. Si Render demande une configuration manuelle : Build Command `echo "Static site: no build required"`, Publish Directory `.`.
6. Lancer le déploiement.

Une fois le service lié, Render peut redéployer automatiquement à chaque mise à jour de la branche suivie.

## Prévisualisation locale

Depuis la racine du dépôt :

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Maintenance

- Modifier le contenu dans `index.html`.
- Modifier l'apparence dans `assets/css/style.css`.
- Modifier les interactions dans `assets/js/main.js`.
- Garder les chemins des images et PDF synchronisés avec les références HTML.
- Ne jamais déposer de clés API, mots de passe ou secrets dans le dépôt.

## Technologies

- HTML5
- CSS3
- JavaScript natif
- Render Static Sites
