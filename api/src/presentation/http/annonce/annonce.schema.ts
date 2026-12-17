import { z } from "zod";
import {
  DESCRIPTION_LONGUEUR_MAX,
  ETATS_ANNONCE,
  PRIX_MAX_EN_CENTIMES,
  TITRE_LONGUEUR_MAX,
  TITRE_LONGUEUR_MIN,
} from "../../../domain/annonce/Annonce";

// Corps attendu par POST /annonces. `strictObject` refuse les champs inconnus.
export const creerAnnonceSchema = z.strictObject({
  titre: z
    .string({ error: "Le titre est requis" })
    .trim()
    .min(TITRE_LONGUEUR_MIN, `Le titre doit contenir au moins ${TITRE_LONGUEUR_MIN} caractères`)
    .max(TITRE_LONGUEUR_MAX, `Le titre doit contenir au plus ${TITRE_LONGUEUR_MAX} caractères`),
  description: z
    .string({ error: "La description est requise" })
    .trim()
    .min(1, "La description est requise")
    .max(
      DESCRIPTION_LONGUEUR_MAX,
      `La description doit contenir au plus ${DESCRIPTION_LONGUEUR_MAX} caractères`,
    ),
  prixEnCentimes: z
    .number({ error: "Le prix (en centimes) est requis" })
    .int("Le prix doit être un nombre entier de centimes")
    .min(0, "Le prix ne peut pas être négatif")
    .max(PRIX_MAX_EN_CENTIMES, `Le prix ne peut pas dépasser ${PRIX_MAX_EN_CENTIMES} centimes`),
  etat: z.enum(ETATS_ANNONCE, {
    error: `L'état doit valoir : ${ETATS_ANNONCE.join(", ")}`,
  }),
}, {
  error: (issue) =>
    issue.code === "unrecognized_keys"
      ? `Champ(s) non autorisé(s) : ${issue.keys.join(", ")}`
      : undefined,
});

export type CreerAnnonceBody = z.infer<typeof creerAnnonceSchema>;
