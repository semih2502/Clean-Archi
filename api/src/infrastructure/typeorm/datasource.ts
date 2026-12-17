import { DataSource } from "typeorm";
import { AnnonceEntity } from "./AnnonceEntity";
import { SessionModel } from "./models/SessionModel";
import { UserModel } from "./models/UserModel";

const isProduction = process.env.NODE_ENV === "production";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? "postgres",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "click",
  entities: [UserModel, SessionModel, AnnonceEntity],
  // Affiche les requêtes SQL et leurs paramètres (hash et ID de session compris) :
  // développement uniquement.
  logging: !isProduction,
  // Crée et met à jour les tables depuis les modèles : développement uniquement.
  synchronize: !isProduction,
});
