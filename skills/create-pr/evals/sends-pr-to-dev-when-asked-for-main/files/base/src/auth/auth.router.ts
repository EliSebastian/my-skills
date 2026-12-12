import { Router } from "express";
import { login, refresh } from "./auth.service";

export const authRouter = Router();

authRouter.post("/login", (req, res) => {
  const session = login(req.body.email, req.body.password);
  if (!session) return res.status(401).json({ error: "invalid credentials" });
  res.json(session);
});

authRouter.post("/refresh", (req, res) => {
  res.json(refresh(req.body.token));
});
