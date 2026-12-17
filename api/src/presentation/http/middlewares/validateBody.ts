import { NextFunction, Request, Response } from "express";
import { z } from "zod";

// Valide req.body avec un schéma zod : 400 avec le détail des erreurs, sinon remplace
// req.body par la valeur nettoyée (trim, champs inconnus refusés...).
export function validateBody(schema: z.ZodType) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: "Données invalides",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
      return;
    }

    req.body = result.data;
    next();
  };
}
