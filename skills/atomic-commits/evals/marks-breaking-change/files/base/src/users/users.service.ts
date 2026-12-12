import { toUser, type User, type UserRow } from './user-mapper.js';

const rows: UserRow[] = [
  { id: 1, email: 'ana@example.com', password: 'correct-horse', created_at: '2026-01-10T09:00:00Z' },
];

export function findUserByEmail(email: string): User | undefined {
  const row = rows.find((candidate) => candidate.email === email);
  return row ? toUser(row) : undefined;
}
