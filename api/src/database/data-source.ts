import { DataSource } from "typeorm";
import { User } from "../entities/User";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 3306),
  username: process.env.DB_USER ?? "root",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_NAME ?? "click",
  // MySQL 8 (caching_sha2_password) sans TLS : mysql2 doit récupérer la clé
  // publique du serveur. Acceptable en local, à laisser à false sur un réseau.
  extra: {
    allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === "true",
  },
  entities: [User],
  // Crée et met à jour les tables depuis les entités : développement uniquement.
  synchronize: process.env.NODE_ENV !== "production",
});
