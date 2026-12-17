import { z } from "zod";
import {
  aAuPlusDeuxDecimales,
  DESCRIPTION_LONGUEUR_MAX,
  ETATS_ANNONCE,
  PRIX_MAX,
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
  prix: z
    .number({ error: "Le prix est requis, sous forme de nombre en euros (ex. 149.99)" })
    .min(0, "Le prix ne peut pas être négatif")
    .max(PRIX_MAX, `Le prix ne peut pas dépasser ${PRIX_MAX} €`)
    .refine(aAuPlusDeuxDecimales, "Le prix doit avoir au plus 2 décimales"),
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
