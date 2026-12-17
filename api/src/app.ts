import { randomUUID } from "node:crypto";
import path from "node:path";
import express from "express";
import { AjouterPhotoAnnonce } from "./application/annonce/AjouterPhotoAnnonce";
import { CreerAnnonce } from "./application/annonce/CreerAnnonce";
import { AppDataSource } from "./datasource";
import { DisqueStockagePhotos } from "./infrastructure/stockage/DisqueStockagePhotos";
import { TypeOrmAnnonceRepository } from "./infrastructure/typeorm/TypeOrmAnnonceRepository";
import { AnnonceController, URL_PHOTOS } from "./presentation/http/annonce/annonce.controller";
import { creerAnnonceRouter } from "./presentation/http/annonce/annonce.routes";
import { errorHandler } from "./presentation/http/middlewares/errorHandler";
import { userRouter } from "./routes/user.routes";

// Assemblage des dépendances (composition root) : seul endroit qui connaît toutes les couches.
const annonceRepository = new TypeOrmAnnonceRepository(AppDataSource);
const creerAnnonce = new CreerAnnonce({
  annonceRepository,
  genererId: randomUUID,
  maintenant: () => new Date(),
});
// Dossier des photos, relatif au dossier depuis lequel l'API est lancée (api/).
const dossierPhotos = path.resolve(process.env.UPLOADS_DIR ?? "uploads", "annonces");
const ajouterPhotoAnnonce = new AjouterPhotoAnnonce({
  annonceRepository,
  stockagePhotos: new DisqueStockagePhotos(dossierPhotos),
});
const annonceController = new AnnonceController(creerAnnonce, ajouterPhotoAnnonce);

export const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Hello world" });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Fichiers photo servis tels quels ; nosniff empêche le navigateur de les interpréter autrement.
app.use(
  URL_PHOTOS,
  express.static(dossierPhotos, {
    setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
  }),
);

app.use("/users", userRouter);
app.use("/annonces", creerAnnonceRouter(annonceController));

app.use(errorHandler);
