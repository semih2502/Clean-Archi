import { Router } from "express";
import { uploadPhoto } from "../middlewares/uploadPhoto";
import { validateBody } from "../middlewares/validateBody";
import { AnnonceController } from "./annonce.controller";
import { creerAnnonceSchema } from "./annonce.schema";

export function creerAnnonceRouter(controller: AnnonceController): Router {
  const router = Router();

  router.post("/", validateBody(creerAnnonceSchema), controller.creer);
  router.post("/:id/photos", uploadPhoto, controller.ajouterPhoto);

  return router;
}
