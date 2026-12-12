import { Router } from "express";
import { validateNewPost } from "./post.validation";
import { createPost, getPost, listPosts } from "./posts.service";

export const postsRouter = Router();

postsRouter.get("/", (_req, res) => {
  res.json(listPosts());
});

postsRouter.get("/:id", (req, res) => {
  const post = getPost(Number(req.params.id));
  if (!post) return res.status(404).json({ error: "post not found" });
  res.json(post);
});

postsRouter.post("/", (req, res) => {
  const errors = validateNewPost(req.body);
  if (errors.length > 0) return res.status(400).json({ errors });
  const post = createPost(req.body);
  res.status(201).json(post);
});
