import { DataSource } from "typeorm";
import { User } from "./entities/User";
import { AnnonceEntity } from "./infrastructure/typeorm/AnnonceEntity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? "postgres",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "click",
  entities: [User, AnnonceEntity],
  // Affiche les requêtes SQL dans le terminal.
  logging: true,
  // Crée et met à jour les tables depuis les entités : développement uniquement.
  synchronize: process.env.NODE_ENV !== "production",
});
