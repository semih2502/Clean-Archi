import { Request, Response } from "express";
import { AppDataSource } from "../database/data-source";
import { User } from "../entities/User";

export async function listUsers(_req: Request, res: Response): Promise<void> {
  const users = await AppDataSource.getRepository(User).find();
  res.json(users);
}
