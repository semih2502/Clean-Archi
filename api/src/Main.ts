import cookieParser from "cookie-parser";
import express from "express";
import { errorHandler } from "./infrastructure/express/errorHandler";
import { ExpressAnnonceRouter } from "./infrastructure/express/ExpressAnnonceRouter";
import { ExpressSessionRouter } from "./infrastructure/express/ExpressSessionRouter";
import { ExpressUserRouter } from "./infrastructure/express/ExpressUserRouter";
import { AppDataSource } from "./infrastructure/typeorm/datasource";

export class Main {
  async run(): Promise<void> {
    const port = Number(process.env.PORT ?? 3000);

    const dataSource = await AppDataSource.initialize();
    console.log("Base de données connectée");

    const app = express();
    app.use(express.json());
    app.use(cookieParser());

    app.get("/", (_req, res) => {
      res.json({ message: "Hello world" });
    });
    app.get("/health", (_req, res) => {
      res.json({ status: "ok" });
    });

    new ExpressUserRouter(app, dataSource).registerRoutes();
    new ExpressSessionRouter(app, dataSource).registerRoutes();
    new ExpressAnnonceRouter(app, dataSource).registerRoutes();

    // Toujours en dernier, après toutes les routes.
    app.use(errorHandler);

    app.listen(port, (error) => {
      if (error) throw error;
      console.log(`Click API démarrée sur http://localhost:${port}`);
    });
  }
}
