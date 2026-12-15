import express from "express";
import { userRouter } from "./routes/user.routes";

export const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Bienvenue sur l'API Click" });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/users", userRouter);
