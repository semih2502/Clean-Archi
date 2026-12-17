import { Annonce, EtatAnnonce } from "../../domain/annonce/Annonce";
import { AnnonceRepository } from "../../domain/annonce/AnnonceRepository";

export interface CreerAnnonceInput {
  titre: string;
  description: string;
  prixEnCentimes: number;
  etat: EtatAnnonce;
}

// Dépendances injectées : le cas d'usage ne connaît ni Express, ni TypeORM, ni l'horloge réelle.
export interface CreerAnnonceDeps {
  annonceRepository: AnnonceRepository;
  genererId: () => string;
  maintenant: () => Date;
}

export class CreerAnnonce {
  constructor(private readonly deps: CreerAnnonceDeps) {}

  async executer(input: CreerAnnonceInput): Promise<Annonce> {
    const annonce = Annonce.creer({
      id: this.deps.genererId(),
      titre: input.titre,
      description: input.description,
      prixEnCentimes: input.prixEnCentimes,
      etat: input.etat,
      dateCreation: this.deps.maintenant(),
      photos: [],
    });

    await this.deps.annonceRepository.enregistrer(annonce);
    return annonce;
  }
}
