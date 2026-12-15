import { DataSource } from "typeorm";
import { User } from "../entities/User";

export const AppDataSource = new DataSource({
  type: "better-sqlite3",
  database: process.env.DB_PATH ?? "database.sqlite",
  entities: [User],
  // Crée et met à jour les tables depuis les entités : développement uniquement.
  synchronize: process.env.NODE_ENV !== "production",
});
