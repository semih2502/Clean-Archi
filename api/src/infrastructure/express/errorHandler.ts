import type { ErrorRequestHandler } from "express";
import {
  EmailAlreadyUsedError,
  InvalidCredentialsError,
  UnauthenticatedError,
  ValidationError,
} from "../../use-cases";

/** Traduit les erreurs métier en réponses HTTP. */
export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
  } else if (error instanceof ValidationError) {
    res.status(400).json({ message: error.message, details: error.details });
  } else if (error instanceof InvalidCredentialsError || error instanceof UnauthenticatedError) {
    res.status(401).json({ message: error.message });
  } else if (error instanceof EmailAlreadyUsedError) {
    res.status(409).json({ message: error.message });
  } else if (error.status >= 400 && error.status < 500) {
    // Erreurs d'Express lui-même, par exemple un JSON mal formé.
    res.status(error.status).json({ message: "Requête invalide" });
  } else {
    console.error(error);
    res.status(500).json({ message: "Erreur interne" });
  }
};
