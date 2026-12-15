import { Request, Response } from "express";
import { QueryFailedError } from "typeorm";
import { AppDataSource } from "../datasource";
import { User } from "../entities/User";

const PG_UNIQUE_VIOLATION = "23505";

export async function listUsers(_req: Request, res: Response): Promise<void> {
  const users = await AppDataSource.getRepository(User).find();
  res.json(users);
}

export async function createUser(req: Request, res: Response): Promise<void> {
  const email: unknown = req.body?.email;

  if (typeof email !== "string" || !email.includes("@")) {
    res.status(400).json({ message: "Un email valide est requis" });
    return;
  }

  const repository = AppDataSource.getRepository(User);

  try {
    const user = await repository.save(repository.create({ email }));
    res.status(201).json(user);
  } catch (error) {
    if (error instanceof QueryFailedError && error.driverError.code === PG_UNIQUE_VIOLATION) {
      res.status(409).json({ message: "Cet email est déjà utilisé" });
      return;
    }
    throw error;
  }
}
