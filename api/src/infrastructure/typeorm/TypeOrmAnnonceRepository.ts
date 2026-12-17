import { DataSource, Repository } from "typeorm";
import { Annonce, EtatAnnonce } from "../../domain/annonce/Annonce";
import { AnnonceRepository } from "../../domain/annonce/AnnonceRepository";
import { AnnonceEntity } from "./AnnonceEntity";

// Adaptateur : implémente le port du domaine avec TypeORM.
export class TypeOrmAnnonceRepository implements AnnonceRepository {
  constructor(private readonly dataSource: DataSource) {}

  // Récupéré à chaque appel : la DataSource n'est initialisée qu'après le chargement de l'app.
  private get repository(): Repository<AnnonceEntity> {
    return this.dataSource.getRepository(AnnonceEntity);
  }

  async enregistrer(annonce: Annonce): Promise<void> {
    await this.repository.upsert(
      {
        id: annonce.id,
        titre: annonce.titre,
        description: annonce.description,
        prixEnCentimes: annonce.prixEnCentimes,
        etat: annonce.etat,
        dateCreation: annonce.dateCreation,
        photos: [...annonce.photos],
      },
      ["id"],
    );
  }

  async trouverParId(id: string): Promise<Annonce | null> {
    const entity = await this.repository.findOneBy({ id });
    if (!entity) return null;

    return Annonce.creer({
      id: entity.id,
      titre: entity.titre,
      description: entity.description,
      prixEnCentimes: entity.prixEnCentimes,
      etat: entity.etat as EtatAnnonce,
      dateCreation: entity.dateCreation,
      photos: entity.photos,
    });
  }
}
