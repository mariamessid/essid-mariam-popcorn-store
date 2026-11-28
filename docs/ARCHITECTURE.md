# Architecture

```
Navigateur ──► Nginx (conteneur frontend :80)
                 ├─ fichiers Angular (try_files -> index.html)
                 └─ /api/*  ──proxy──► Express (conteneur backend :3000) ──► PostgreSQL (conteneur db :5432)
```

## Modèle de données
- **Recette** (id, nom, categorie, description, ingredients[], allergenes[], disponible, imageUrl)
- **Tinbox** (id, nomBoite, volumeLitres, prix, messagePersonnalise, clientEmail, statut)
- Relation **plusieurs-à-plusieurs** via la table `tinbox_recettes` (une Tinbox = 2 à 3 Recettes).

## Sécurité
- Aucun secret en dur : tout passe par `.env` (modèle : `.env.example`).
- Login admin -> JWT (2 h) -> envoyé par l'interceptor Angular -> vérifié par le middleware `verifierAdmin`.
- Routes publiques : lecture des recettes, création d'une Tinbox (commande). Tout le reste : admin.

## Fichiers clés à savoir expliquer
| Fichier | Rôle |
|---|---|
| `backend/src/app.js` | Middlewares (cors, json), routes, Swagger, gestion d'erreurs |
| `backend/src/models/index.js` | Tables et relation N-N (Sequelize) |
| `backend/src/middlewares/auth.js` | Vérification du JWT |
| `frontend/src/app/services/panier.service.ts` | `signal` + `computed` (total, livraison offerte) |
| `frontend/src/app/interceptors/api.interceptor.ts` | Jeton + erreurs centralisées |
| `frontend/src/app/guards/admin.guard.ts` | Protection de `/admin` |
| `frontend/src/app/validators/nombre-saveurs.validator.ts` | Validateur personnalisé 2–3 saveurs |
| `frontend/Dockerfile` + `nginx.conf` | Build multi-étapes, `try_files`, proxy `/api` |
