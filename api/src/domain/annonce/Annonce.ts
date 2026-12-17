import { DomainError } from "../errors";

// État de l'objet vendu : une marketplace de seconde main en a besoin dès la création.
export const ETATS_ANNONCE = ["neuf", "comme_neuf", "bon", "correct", "abime"] as const;
export type EtatAnnonce = (typeof ETATS_ANNONCE)[number];

export const TITRE_LONGUEUR_MIN = 3;
export const TITRE_LONGUEUR_MAX = 100;
export const DESCRIPTION_LONGUEUR_MAX = 5000;
export const PRIX_MAX_EN_CENTIMES = 100_000_000; // 1 000 000 €
export const NB_PHOTOS_MAX = 10;

export interface AnnonceProps {
  id: string;
  titre: string;
  description: string;
  // Le prix est stocké en centimes : un entier évite les erreurs d'arrondi des flottants.
  prixEnCentimes: number;
  etat: EtatAnnonce;
  dateCreation: Date;
  // Noms des fichiers photo, dans l'ordre d'ajout. Le stockage réel est hors du domaine.
  photos: string[];
}

// Entité métier : elle garantit ses propres règles, quelle que soit la couche qui l'appelle.
export class Annonce {
  private constructor(private readonly props: AnnonceProps) {}

  static creer(props: Omit<AnnonceProps, "photos"> & { photos?: string[] }): Annonce {
    const titre = props.titre.trim();
    const description = props.description.trim();

    if (titre.length < TITRE_LONGUEUR_MIN || titre.length > TITRE_LONGUEUR_MAX) {
      throw new DomainError(
        `Le titre doit contenir entre ${TITRE_LONGUEUR_MIN} et ${TITRE_LONGUEUR_MAX} caractères`,
      );
    }
    if (description.length === 0 || description.length > DESCRIPTION_LONGUEUR_MAX) {
      throw new DomainError(
        `La description doit contenir entre 1 et ${DESCRIPTION_LONGUEUR_MAX} caractères`,
      );
    }
    if (
      !Number.isInteger(props.prixEnCentimes) ||
      props.prixEnCentimes < 0 ||
      props.prixEnCentimes > PRIX_MAX_EN_CENTIMES
    ) {
      throw new DomainError(
        `Le prix doit être un nombre entier de centimes entre 0 et ${PRIX_MAX_EN_CENTIMES}`,
      );
    }
    if (!ETATS_ANNONCE.includes(props.etat)) {
      throw new DomainError(`L'état doit valoir : ${ETATS_ANNONCE.join(", ")}`);
    }

    const photos = props.photos ?? [];
    if (photos.length > NB_PHOTOS_MAX) {
      throw new DomainError(`Une annonce ne peut pas avoir plus de ${NB_PHOTOS_MAX} photos`);
    }

    return new Annonce({ ...props, titre, description, photos: [...photos] });
  }

  peutAjouterPhoto(): boolean {
    return this.props.photos.length < NB_PHOTOS_MAX;
  }

  ajouterPhoto(nom: string): void {
    if (!this.peutAjouterPhoto()) {
      throw new DomainError(`Une annonce ne peut pas avoir plus de ${NB_PHOTOS_MAX} photos`);
    }
    this.props.photos.push(nom);
  }

  get id(): string {
    return this.props.id;
  }
  get titre(): string {
    return this.props.titre;
  }
  get description(): string {
    return this.props.description;
  }
  get prixEnCentimes(): number {
    return this.props.prixEnCentimes;
  }
  get etat(): EtatAnnonce {
    return this.props.etat;
  }
  get dateCreation(): Date {
    return this.props.dateCreation;
  }
  get photos(): readonly string[] {
    return this.props.photos;
  }
}
