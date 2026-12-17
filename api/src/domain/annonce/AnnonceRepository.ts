import { Annonce } from "./Annonce";

// Port : le domaine dit ce dont il a besoin, l'infrastructure fournit l'implémentation.
export interface AnnonceRepository {
  // Crée l'annonce ou met à jour celle qui a le même id.
  enregistrer(annonce: Annonce): Promise<void>;
  trouverParId(id: string): Promise<Annonce | null>;
}
