import { Router } from "express";
import { login, refresh } from "./auth.service";

export const authRouter = Router();

authRouter.post("/login", (req, res) => {
  const session = login(req.body.email, req.body.password);
  if (!session) return res.status(401).json({ error: "invalid credentials" });
  res.json(session);
});

authRouter.post("/refresh", (req, res) => {
  const session = refresh(req.body.token);
  if (!session) return res.status(401).json({ error: "session expired, log in again" });
  res.json(session);
});
