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

## Routes

| Méthode | Route       | Description               |
| ------- | ----------- | ------------------------- |
| GET     | `/`         | Hello world               |
| GET     | `/health`   | État de l'API             |
| GET     | `/users`    | Liste des utilisateurs    |
| POST    | `/users`    | Création d'un utilisateur |
| POST    | `/annonces` | Création d'une annonce    |

La collection Bruno pour tester ces routes est dans `bruno/`.
