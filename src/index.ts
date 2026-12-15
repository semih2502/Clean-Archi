import express, { Request, Response } from "express";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Hello world" });
});

app.listen(PORT, () => {
  console.log(`Click API démarrée sur http://localhost:${PORT}`);
});
