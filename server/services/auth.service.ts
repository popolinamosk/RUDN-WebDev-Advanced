import bcrypt from "bcryptjs";
import * as usersRepository from "../repositories/users.repository.ts";
import type { User } from "../types/user.ts";

const SALT_ROUNDS = 10;

export async function register(
  email: string,
  displayName: string,
  password: string,
): Promise<User | null> {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  return usersRepository.insert(email, displayName, passwordHash);
}
