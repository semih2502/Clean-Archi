import { Column, Entity, PrimaryColumn } from "typeorm";

// Modèle de persistance, distinct de l'entité métier Annonce.
// Le type SQL est toujours précisé dans @Column : tsx (utilisé par `npm run dev`)
// ne génère pas les métadonnées qui permettraient à TypeORM de le déduire.
@Entity("annonces")
export class AnnonceEntity {
  // L'id est généré par le cas d'usage, pas par la base.
  @PrimaryColumn({ type: "uuid" })
  id!: string;

  @Column({ type: "varchar", length: 100 })
  titre!: string;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "integer" })
  prixEnCentimes!: number;

  @Column({ type: "varchar", length: 20 })
  etat!: string;

  @Column({ type: "timestamptz" })
  dateCreation!: Date;

  // Noms des fichiers photo. La valeur par défaut remplit aussi les lignes déjà existantes.
  @Column({ type: "text", array: true, default: () => "'{}'" })
  photos!: string[];
}
