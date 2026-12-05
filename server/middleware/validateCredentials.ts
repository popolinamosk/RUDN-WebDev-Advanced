import type { Request, Response, NextFunction } from "express";

const MIN_PASSWORD_LENGTH = 8;

export function validateCredentials(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { email, password } = req.body;

  if (typeof email !== "string" || !email.includes("@")) {
    res
      .status(400)
      .json({ error: "email обязателен и должен быть похож на почту" });
    return;
  }

  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    res.status(400).json({
      error: `Пароль обязателен, минимум ${MIN_PASSWORD_LENGTH} символов`,
    });
    return;
  }

  next();
}
