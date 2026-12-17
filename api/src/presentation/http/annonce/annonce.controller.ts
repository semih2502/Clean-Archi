import { Request, Response } from "express";
import { z } from "zod";
import { AjouterPhotoAnnonce } from "../../../application/annonce/AjouterPhotoAnnonce";
import { CreerAnnonce } from "../../../application/annonce/CreerAnnonce";
import { Annonce } from "../../../domain/annonce/Annonce";
import { NotFoundError } from "../../../domain/errors";
import { CHAMP_PHOTO, detecterFormatPhoto } from "../middlewares/uploadPhoto";
import { CreerAnnonceBody } from "./annonce.schema";

// Préfixe public sous lequel app.ts sert les fichiers photo.
export const URL_PHOTOS = "/uploads/annonces";

function urlPhoto(nom: string): string {
  return `${URL_PHOTOS}/${nom}`;
}

// Représentation JSON d'une annonce renvoyée par l'API.
function versJson(annonce: Annonce) {
  return {
    id: annonce.id,
    titre: annonce.titre,
    description: annonce.description,
    prixEnCentimes: annonce.prixEnCentimes,
    etat: annonce.etat,
    dateCreation: annonce.dateCreation.toISOString(),
    photos: annonce.photos.map(urlPhoto),
  };
}

export class AnnonceController {
  constructor(
    private readonly creerAnnonce: CreerAnnonce,
    private readonly ajouterPhotoAnnonce: AjouterPhotoAnnonce,
  ) {}

  // POST /annonces : le corps a déjà été validé par le middleware zod.
  creer = async (req: Request, res: Response): Promise<void> => {
    const body = req.body as CreerAnnonceBody;
    const annonce = await this.creerAnnonce.executer(body);

    res.status(201).location(`/annonces/${annonce.id}`).json(versJson(annonce));
  };

  // POST /annonces/:id/photos : le fichier a déjà été lu par multer (req.file).
  ajouterPhoto = async (req: Request, res: Response): Promise<void> => {
    // Un id qui n'est pas un UUID ne peut désigner aucune annonce (et ferait échouer PostgreSQL).
    const id = z.uuid().safeParse(req.params.id);
    if (!id.success) {
      throw new NotFoundError("Annonce introuvable");
    }

    if (!req.file) {
      res.status(400).json({ message: `Aucune photo envoyée (champ « ${CHAMP_PHOTO} » attendu)` });
      return;
    }

    const format = detecterFormatPhoto(req.file.buffer);
    if (!format) {
      res.status(415).json({ message: "Format non pris en charge : JPEG, PNG ou WebP attendu" });
      return;
    }

    const { annonce, photo } = await this.ajouterPhotoAnnonce.executer({
      annonceId: id.data,
      photo: { contenu: req.file.buffer, format },
    });

    res.status(201).location(urlPhoto(photo)).json(versJson(annonce));
  };
}
