import jwt from "jsonwebtoken";
import { config } from "../config";

export interface Session {
  userId: number;
  token: string;
}

const users = [{ id: 1, email: "ana@example.com", password: "secret" }];

export function login(email: string, password: string): Session | undefined {
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return undefined;
  const token = jwt.sign({ sub: user.id }, config.jwtSecret, { expiresIn: "1h" });
  return { userId: user.id, token };
}

export function refresh(token: string): Session | undefined {
  let payload: { sub: number };
  try {
    payload = jwt.verify(token, config.jwtSecret) as unknown as { sub: number };
  } catch {
    // expired or tampered token: the caller answers 401 instead of crashing
    return undefined;
  }
  const fresh = jwt.sign({ sub: payload.sub }, config.jwtSecret, { expiresIn: "1h" });
  return { userId: payload.sub, token: fresh };
}
