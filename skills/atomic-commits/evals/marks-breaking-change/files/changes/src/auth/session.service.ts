import { randomUUID } from 'node:crypto';
import { findUserByEmail } from '../users/users.service.js';

const SESSION_SECONDS = 3600;

export interface Session {
  accessToken: string;
  expiresIn: number;
  user: {
    id: number;
    email: string;
  };
}

export function createSession(email: string, password: string): Session | null {
  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    return null;
  }
  return {
    accessToken: randomUUID(),
    expiresIn: SESSION_SECONDS,
    user: { id: user.id, email: user.email },
  };
}
