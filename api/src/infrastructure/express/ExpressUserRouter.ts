import type { Express } from "express";
import type { DataSource } from "typeorm";
import { UserController } from "../../controllers";
import { Argon2PasswordHasher } from "../argon2/Argon2PasswordHasher";
import { TypeORMUserRepository } from "../typeorm/TypeORMUserRepository";
import { createUserSchema } from "../zod/schemas";
import { ZodValidator } from "../zod/ZodValidator";
import { handle, handleAuthenticated } from "./http";
import { createRequireAuth } from "./requireAuth";

export class ExpressUserRouter {
  protected userController: UserController;

  constructor(
    protected app: Express,
    protected dataSource: DataSource,
  ) {
    this.userController = new UserController(
      new TypeORMUserRepository(dataSource),
      new Argon2PasswordHasher(),
      new ZodValidator(createUserSchema),
    );
  }

  registerRoutes(): void {
    const requireAuth = createRequireAuth(this.dataSource);

    this.app.post(
      "/users",
      handle((req) => this.userController.create(req)),
    );
    this.app.get(
      "/users/me",
      requireAuth,
      handleAuthenticated((req) => this.userController.me(req)),
    );
  }
}
