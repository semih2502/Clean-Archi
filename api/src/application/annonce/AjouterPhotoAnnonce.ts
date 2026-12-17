import { Annonce } from "../../domain/annonce/Annonce";
import { AnnonceRepository } from "../../domain/annonce/AnnonceRepository";
import { DomainError, NotFoundError } from "../../domain/errors";
import { PhotoAStocker, StockagePhotos } from "./StockagePhotos";

export interface AjouterPhotoAnnonceInput {
  annonceId: string;
  photo: PhotoAStocker;
}

export interface AjouterPhotoAnnonceDeps {
  annonceRepository: AnnonceRepository;
  stockagePhotos: StockagePhotos;
}

export class AjouterPhotoAnnonce {
  constructor(private readonly deps: AjouterPhotoAnnonceDeps) {}

  async executer(input: AjouterPhotoAnnonceInput): Promise<{ annonce: Annonce; photo: string }> {
    const annonce = await this.deps.annonceRepository.trouverParId(input.annonceId);
    if (!annonce) {
      throw new NotFoundError("Annonce introuvable");
    }
    // Vérifié avant d'écrire le fichier, pour ne pas laisser de photo orpheline.
    if (!annonce.peutAjouterPhoto()) {
      throw new DomainError("Nombre maximum de photos atteint pour cette annonce");
    }

    const nom = await this.deps.stockagePhotos.enregistrer(input.photo);
    try {
      annonce.ajouterPhoto(nom);
      await this.deps.annonceRepository.enregistrer(annonce);
    } catch (error) {
      await this.deps.stockagePhotos.supprimer(nom);
      throw error;
    }

    return { annonce, photo: nom };
  }
}
