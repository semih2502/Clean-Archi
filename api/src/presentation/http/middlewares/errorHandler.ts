import { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { DomainError, NotFoundError } from "../../../domain/errors";
import { CHAMP_PHOTO, TAILLE_PHOTO_MAX_EN_OCTETS } from "./uploadPhoto";

// Dernier middleware : traduit les erreurs en réponses JSON.
export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (error instanceof NotFoundError) {
    res.status(404).json({ message: error.message });
    return;
  }

  // Erreurs levées par multer pendant la lecture du formulaire multipart.
  if (error instanceof MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      const max = TAILLE_PHOTO_MAX_EN_OCTETS / (1024 * 1024);
      res.status(413).json({ message: `La photo ne doit pas dépasser ${max} Mo` });
      return;
    }
    res.status(400).json({
      message: `Formulaire invalide : envoyez une seule photo dans le champ « ${CHAMP_PHOTO} »`,
    });
    return;
  }

  if (error instanceof DomainError) {
    res.status(422).json({ message: error.message });
    return;
  }

  // JSON mal formé dans le corps de la requête (levé par express.json()).
  if (error instanceof SyntaxError && "status" in error && error.status === 400) {
    res.status(400).json({ message: "Le corps de la requête n'est pas un JSON valide" });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Erreur interne du serveur" });
}
