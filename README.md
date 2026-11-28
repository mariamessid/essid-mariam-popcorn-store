# 🍿 Maison Popcorn – Popcorn Store

Application web de vente et de personnalisation de popcorn artisanal haut de gamme
(projet académique individuel, inspiré de l'enseigne « Madame Popcorn »).

**Stack** : Angular 19 (Signals, formulaires réactifs) · Node.js / Express · PostgreSQL (Sequelize) · Swagger UI · Docker Compose · Nginx.

## Fonctionnalités
- **Recettes** (saveurs) : catalogue, filtre par catégorie, page détail `/recettes/:id`, CRUD complet en admin.
- **Tinboxes** (boîtes) : composeur (format Junior / Classic / Corporate, 2 à 3 saveurs, message personnalisé), panier avec seuil de livraison offerte (60 €), commande, gestion des statuts et suppression en admin.
- **Admin** : route `/admin` protégée par un Guard + connexion JWT.

## Prérequis
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et **démarré**.
- (Optionnel, pour les tests) Node.js 20+ et Google Chrome.

## Lancement avec Docker
```bash
cp .env.example .env        # Windows (cmd) : copy .env.example .env
# éditez .env : mots de passe, JWT_SECRET, compte admin
docker compose up --build
```
Le premier démarrage dure quelques minutes (téléchargement des images + compilation Angular).

| Service | URL |
|---|---|
| Site (Angular + Nginx) | http://localhost:4200 |
| API REST | http://localhost:3000/api/recettes |
| Documentation Swagger | http://localhost:3000/swagger |
| Admin | http://localhost:4200/login (identifiants = `ADMIN_EMAIL` / `ADMIN_PASSWORD` du `.env`) |

Arrêt : `Ctrl+C` puis `docker compose down` (ajoutez `-v` pour effacer aussi la base).

## Tests unitaires (Jasmine / Karma)
```bash
cd frontend
npm install
npm test        # ouvre Chrome : RecetteService + RecetteCardComponent
```

## Structure
```
backend/   API Express : routes, modèles Sequelize, middlewares, seed, Swagger
frontend/  Angular : components, services, pipes, validators, guards, interceptors
docs/      Architecture et aide à la soutenance
rapport/   Plan du rapport
presentation/  Plan de la présentation
```

## Sources
- Angular : https://angular.dev (Signals, Reactive Forms, Router, HttpClient, Testing)
- Express : https://expressjs.com — Sequelize : https://sequelize.org — PostgreSQL : https://www.postgresql.org/docs/
- OpenAPI / Swagger UI : https://swagger.io/specification/ et https://github.com/scottie1984/swagger-ui-express
- JSON Web Tokens : https://jwt.io
- Docker / Compose : https://docs.docker.com — Nginx : https://nginx.org/en/docs/
- Photos des recettes : photographies personnelles de l'auteure
- Polices : Playfair Display et Plus Jakarta Sans (Google Fonts)
- Inspiration visuelle : enseigne « Madame Popcorn » (aucun contenu copié)

## Photos et recettes (v3)
- Les 7 photos sont dans `frontend/public/images/` (noms sans accents) et servies sur `/images/<fichier>`.
- Les 7 recettes (avec `imageUrl: '/images/...'`) sont dans `backend/src/seed.js`.
- Au démarrage, le seed supprime les anciennes recettes d'exemple et crée les 7 recettes manquantes ;
  vos modifications faites depuis l'admin sont conservées.
- Pour changer une photo du site (accueil, galerie) : `frontend/src/app/data/photos.ts`.
- Pour repartir d'une base vierge : `docker compose down -v` puis `docker compose up --build`.
