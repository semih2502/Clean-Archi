import { z } from "zod";

const email = z
  .string("L'email est requis")
  .trim()
  .toLowerCase()
  .pipe(z.email("L'email n'est pas valide").max(254, "L'email est trop long"));

export const createUserSchema = z.object({
  email,
  password: z
    .string("Le mot de passe est requis")
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .max(128, "Le mot de passe doit contenir au plus 128 caractères"),
});

// Pas de règle de longueur minimale ici : un mauvais mot de passe doit donner une 401.
export const loginSchema = z.object({
  email,
  password: z
    .string("Le mot de passe est requis")
    .min(1, "Le mot de passe est requis")
    .max(128, "Le mot de passe doit contenir au plus 128 caractères"),
});
