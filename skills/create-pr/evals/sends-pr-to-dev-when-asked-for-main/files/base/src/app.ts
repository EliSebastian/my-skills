import express from "express";
import { authRouter } from "./auth/auth.router";
import { postsRouter } from "./posts/posts.router";

export const app = express();

app.use(express.json());
app.use("/auth", authRouter);
app.use("/posts", postsRouter);
