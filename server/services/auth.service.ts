import bcrypt from "bcryptjs";
import * as usersRepository from "../repositories/users.repository.ts";
import { createToken } from "../token.ts";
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

export async function login(
  email: string,
  password: string,
): Promise<{ token: string; user: User } | null> {
  const found = await usersRepository.findByEmailWithHash(email);

  if (found === null) {
    return null;
  }

  const isPasswordRight = await bcrypt.compare(password, found.passwordHash);

  if (!isPasswordRight) {
    return null;
  }

  return {
    token: createToken(Number(found.user.id), found.user.role),
    user: found.user,
  };
}
