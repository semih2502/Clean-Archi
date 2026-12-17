import "reflect-metadata";
import "dotenv/config";
import { Main } from "./Main";

new Main().run().catch((error) => {
  console.error("Échec du démarrage :", error);
  process.exit(1);
});
