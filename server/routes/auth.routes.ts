import { Router } from "express";
import * as authController from "../controllers/auth.controller.ts";
import { validateCredentials } from "../middleware/validateCredentials.ts";

export const authRouter = Router();

authRouter.post("/register", validateCredentials, authController.register);
authRouter.post("/login", validateCredentials, authController.login);
authRouter.post("/logout", authController.logout);
