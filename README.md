<p align="center">
  <img src="Click_logo_noir.png" alt="Click" width="240">
</p>

# Click

Marketplace de seconde main développée en **Clean Architecture**, exposée via une **API REST**.

## Binôme

- Quentin COUTEREAU
- Semih AKTAS

## Sujet

Application de vente d'objets de seconde main entre particuliers : gestion des comptes, publication d'annonces avec images stockées côté serveur et messagerie instantanée entre acheteurs et vendeurs.

## Stack

- **TypeScript**, transcompilé en **JavaScript** et exécuté par **Node.js**
- **Express** pour l'API REST
- **TypeORM** pour l'accès à la base de données (**PostgreSQL**, driver pg)

## Démarrage

L'API se trouve dans le dossier `api/`.

```bash
cd api
npm install
cp .env.example .env          # port de l'API et accès PostgreSQL
docker compose up -d --wait   # démarre PostgreSQL et crée la base DB_NAME
npm run dev     # live-reload avec nodemon + tsx (relance à chaque modif dans src/)
npm run build   # compile TypeScript vers dist/
npm start       # lance la version compilée
```

Si l'API refuse de démarrer après un changement de modèle (`contains null values`), recréez la base de développement, **ce qui efface ses données** : `docker compose down -v && docker compose up -d --wait`.

## Architecture

Les dépendances vont toujours vers le métier : une couche n'importe jamais celle du dessous, qui lui est injectée par constructeur.

| Couche         | Dossier (`api/src/`)          | Contenu                                                |
| -------------- | ----------------------------- | ------------------------------------------------------ |
| Entités        | `entities/`                   | `User`, `Session` : aucune dépendance technique        |
| Cas d'usage    | `use-cases/`                  | `CreateUser`, `Login`, `Logout`, `Authenticate`        |
| Adaptateurs    | `controllers/`, `interfaces/` | Controllers et contrats (repositories, validateurs...) |
| Infrastructure | `infrastructure/`             | Express, TypeORM, argon2, zod                          |

`Main.ts` crée l'app Express et la connexion à la base, puis instancie les routeurs.

## Sessions

1. `POST /sessions` vérifie le mot de passe (argon2) et crée en base une session identifiée par un UUID aléatoire, valable 7 jours.
2. L'ID est stocké côté client dans un cookie `HttpOnly`, `SameSite=Lax`, et `Secure` en production.
3. Le navigateur le renvoie automatiquement à chaque requête.
4. Le middleware `requireAuth` vérifie la session et transmet `user` au controller, ou répond 401.

Pour réserver une route aux personnes connectées :

```ts
const requireAuth = createRequireAuth(this.dataSource);

this.app.post(
  "/listings",
  requireAuth, // avant multer, pour ne pas accepter de fichier d'un inconnu
  handleAuthenticated((req) => this.listingController.create(req)),
);
```

Le controller reçoit un `IAuthenticatedRequest`. L'auteur se lit dans `req.user.id`, jamais dans `req.body`.

## Routes

| Méthode | Route               | Connexion | Description                  |
| ------- | ------------------- | --------- | ---------------------------- |
| GET     | `/`                 |           | Hello world                  |
| GET     | `/health`           |           | État de l'API                |
| POST    | `/users`            |           | Création d'un compte         |
| GET     | `/users/me`         | Requise   | Compte de la personne connectée |
| POST    | `/sessions`         |           | Connexion                    |
| DELETE  | `/sessions/current` | Requise   | Déconnexion                  |
| POST    | `/annonces`         |           | Création d'une annonce       |
| POST    | `/annonces/:id/photos` |        | Ajout d'une photo (multipart, champ `photo`) |

La collection Bruno pour tester ces routes est dans `bruno/`, à lancer dans l'ordre.
