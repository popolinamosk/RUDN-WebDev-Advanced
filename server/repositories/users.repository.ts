import { DatabaseError } from "pg";
import { pool } from "../db/pool.ts";
import type { User, Role } from "../types/user.ts";

type UserRow = {
  id: number;
  email: string;
  display_name: string;
  role: Role;
};

function toUser(row: UserRow): User {
  return {
    id: String(row.id),
    email: row.email,
    displayName: row.display_name,
    role: row.role,
  };
}

const UNIQUE_VIOLATION = "23505";

export async function insert(
  email: string,
  displayName: string,
  passwordHash: string,
): Promise<User | null> {
  try {
    const result = await pool.query(
      `INSERT INTO users (email, display_name, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, email, display_name, role`,
      [email, displayName, passwordHash],
    );

    return toUser(result.rows[0]);
  } catch (error) {
    if (error instanceof DatabaseError && error.code === UNIQUE_VIOLATION) {
      return null;
    }

    throw error;
  }
}

export async function findByEmailWithHash(
  email: string,
): Promise<{ user: User; passwordHash: string } | null> {
  const result = await pool.query(
    `SELECT id, email, display_name, role, password_hash
     FROM users
     WHERE email = $1`,
    [email],
  );

  if (result.rows.length === 0) {
    return null;
  }

  const row = result.rows[0];

  return { user: toUser(row), passwordHash: row.password_hash };
}
