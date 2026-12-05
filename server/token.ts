import jwt from "jsonwebtoken";
import type { Role } from "./types/user.ts";

const SECRET = process.env.JWT_SECRET as string;

export type TokenPayload = {
  sub: string;
  role: Role;
};

export function createToken(userId: number, role: Role): string {
  return jwt.sign({ sub: String(userId), role }, SECRET, { expiresIn: "2h" });
}

export function readToken(token: string): TokenPayload {
  return jwt.verify(token, SECRET) as TokenPayload;
}
