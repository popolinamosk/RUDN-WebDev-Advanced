import type { Role } from "./user.ts";

declare global {
  namespace Express {
    interface Request {
      user?: { id: number; role: Role };
    }
  }
}
