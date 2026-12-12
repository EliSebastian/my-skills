import { randomUUID } from 'node:crypto';
import { findUserByEmail } from '../users/users.service.js';

export interface Session {
  token: string;
  userId: number;
}

export function createSession(email: string, password: string): Session | null {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    return null;
  }
  return { token: randomUUID(), userId: user.id };
}
