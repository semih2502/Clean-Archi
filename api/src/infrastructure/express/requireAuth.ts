import type { RequestHandler } from "express";
import type { DataSource } from "typeorm";
import { z } from "zod";
import { AuthenticateUseCase, UnauthenticatedError } from "../../use-cases";
import { TypeORMSessionRepository } from "../typeorm/TypeORMSessionRepository";
import { TypeORMUserRepository } from "../typeorm/TypeORMUserRepository";
import { SESSION_COOKIE } from "./http";

/** Crée le middleware qui réserve une route aux personnes connectées. */
export function createRequireAuth(dataSource: DataSource): RequestHandler {
  const authenticate = new AuthenticateUseCase(
    new TypeORMUserRepository(dataSource),
    new TypeORMSessionRepository(dataSource),
  );

  return async (req, res, next) => {
    const sessionId = z.uuid().safeParse(req.cookies[SESSION_COOKIE]);
    if (!sessionId.success) {
      throw new UnauthenticatedError();
    }

    Object.assign(res.locals, await authenticate.execute(sessionId.data));
    next();
  };
}
