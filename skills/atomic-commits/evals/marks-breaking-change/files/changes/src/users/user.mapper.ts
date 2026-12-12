export interface UserRow {
  id: number;
  email: string;
  password: string;
  created_at: string;
}

export interface User {
  id: number;
  email: string;
  password: string;
  createdAt: Date;
}

export function toUser(row: UserRow): User {
  return { id: row.id, email: row.email, password: row.password, createdAt: new Date(row.created_at) };
}
