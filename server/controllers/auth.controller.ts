import type { CookieOptions, Request, Response } from "express";
import * as authService from "../services/auth.service.ts";

const TWO_HOURS = 2 * 60 * 60 * 1000;

export const AUTH_COOKIE: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  maxAge: TWO_HOURS,
};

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

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const result = await authService.login(email, password);

  if (result === null) {
    res.status(401).json({ error: "Неверная почта или пароль" });
    return;
  }

  res.cookie("token", result.token, AUTH_COOKIE);
  res.json(result.user);
}

export function logout(req: Request, res: Response) {
  res.clearCookie("token");
  res.status(204).end();
}
