import { Router } from "express";
import { getPost, listPosts } from "./posts.service";

export const postsRouter = Router();

postsRouter.get("/", (_req, res) => {
  res.json(listPosts());
});

postsRouter.get("/:id", (req, res) => {
  res.json(getPost(Number(req.params.id)));
});
