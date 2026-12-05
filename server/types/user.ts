export type Role = "user" | "moderator";

export type User = {
  id: string;
  email: string;
  displayName: string;
  role: Role;
};
