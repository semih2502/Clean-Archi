import { Router } from "express";
import { errorHandler } from "../middlewares/errorHandler";
import { uploadPhoto } from "../middlewares/uploadPhoto";
import { validateBody } from "../middlewares/validateBody";
import { AnnonceController } from "./annonce.controller";
import { creerAnnonceSchema } from "./annonce.schema";

export function creerAnnonceRouter(controller: AnnonceController): Router {
  const router = Router();

  router.post("/", validateBody(creerAnnonceSchema), controller.creer);
  router.post("/:id/photos", uploadPhoto, controller.ajouterPhoto);
  router.use(errorHandler);

  return router;
}
