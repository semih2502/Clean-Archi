import type { Express } from "express";
import type { DataSource } from "typeorm";
import { SessionController } from "../../controllers";
import { Argon2PasswordHasher } from "../argon2/Argon2PasswordHasher";
import { TypeORMSessionRepository } from "../typeorm/TypeORMSessionRepository";
import { TypeORMUserRepository } from "../typeorm/TypeORMUserRepository";
import { loginSchema } from "../zod/schemas";
import { ZodValidator } from "../zod/ZodValidator";
import { handle, handleAuthenticated } from "./http";
import { createRequireAuth } from "./requireAuth";

export class ExpressSessionRouter {
  protected sessionController: SessionController;

  constructor(
    protected app: Express,
    protected dataSource: DataSource,
  ) {
    this.sessionController = new SessionController(
      new TypeORMUserRepository(dataSource),
      new TypeORMSessionRepository(dataSource),
      new Argon2PasswordHasher(),
      new ZodValidator(loginSchema),
    );
  }

  registerRoutes(): void {
    const requireAuth = createRequireAuth(this.dataSource);

    this.app.post(
      "/sessions",
      handle((req) => this.sessionController.login(req)),
    );
    this.app.delete(
      "/sessions/current",
      requireAuth,
      handleAuthenticated((req) => this.sessionController.logout(req)),
    );
  }
}
