import "reflect-metadata";
import "dotenv/config";
import { app } from "./app";
import { AppDataSource } from "./database/data-source";

const port = Number(process.env.PORT ?? 3000);

async function main(): Promise<void> {
  await AppDataSource.initialize();
  console.log("Base de données connectée");

  app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Click API démarrée sur http://localhost:${port}`);
  });
}

main().catch((error) => {
  console.error("Échec du démarrage :", error);
  process.exit(1);
});
