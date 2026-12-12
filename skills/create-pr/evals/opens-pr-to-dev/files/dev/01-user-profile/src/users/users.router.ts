import { Router } from "express";

export const usersRouter = Router();

usersRouter.get("/:id/profile", (req, res) => {
  res.json({ id: Number(req.params.id), name: "Ana", bio: "" });
});
