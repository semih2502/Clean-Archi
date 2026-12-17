import { randomUUID } from "node:crypto";
import path from "node:path";
import express from "express";
import type { Express } from "express";
import type { DataSource } from "typeorm";
import { AjouterPhotoAnnonce } from "../../application/annonce/AjouterPhotoAnnonce";
import { CreerAnnonce } from "../../application/annonce/CreerAnnonce";
import { AnnonceController, URL_PHOTOS } from "../../presentation/http/annonce/annonce.controller";
import { creerAnnonceRouter } from "../../presentation/http/annonce/annonce.routes";
import { DisqueStockagePhotos } from "../stockage/DisqueStockagePhotos";
import { TypeOrmAnnonceRepository } from "../typeorm/TypeOrmAnnonceRepository";

// Dossier des photos, relatif au dossier depuis lequel l'API est lancée (api/).
const dossierPhotos = path.resolve(process.env.UPLOADS_DIR ?? "uploads", "annonces");

export class ExpressAnnonceRouter {
  protected annonceController: AnnonceController;

  constructor(
    protected app: Express,
    protected dataSource: DataSource,
  ) {
    const annonceRepository = new TypeOrmAnnonceRepository(dataSource);
    this.annonceController = new AnnonceController(
      new CreerAnnonce({
        annonceRepository,
        genererId: randomUUID,
        maintenant: () => new Date(),
      }),
      new AjouterPhotoAnnonce({
        annonceRepository,
        stockagePhotos: new DisqueStockagePhotos(dossierPhotos),
      }),
    );
  }

  registerRoutes(): void {
    this.app.use("/annonces", creerAnnonceRouter(this.annonceController));

    // Fichiers photo servis tels quels ; nosniff empêche le navigateur de les interpréter autrement.
    this.app.use(
      URL_PHOTOS,
      express.static(dossierPhotos, {
        setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
      }),
    );
  }
}
