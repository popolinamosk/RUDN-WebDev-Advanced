import type { Request, Response } from "express";
import * as authService from "../services/auth.service.ts";

export async function register(req: Request, res: Response) {
  const { email, displayName, password } = req.body;

  const user = await authService.register(
    email,
    displayName ?? email,
    password,
  );

  if (user === null) {
    res.status(409).json({ error: "Такая почта уже зарегистрирована" });
    return;
  }

  res.status(201).json(user);
}
