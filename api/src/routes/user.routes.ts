import { Router } from "express";
import { listUsers } from "../controllers/user.controller";

export const userRouter = Router();

userRouter.get("/", listUsers);
