import express, { Router } from "express";
import { withRetry } from "./retry";
import { putObject } from "./storage";

const ALLOWED = ["image/png", "image/jpeg", "image/webp"];

export const uploadsRouter = Router();

uploadsRouter.post("/images", express.raw({ type: ALLOWED, limit: "5mb" }), async (req, res) => {
  const type = req.header("content-type") ?? "";
  if (!ALLOWED.includes(type)) return res.status(415).json({ error: "only png, jpeg and webp" });
  const key = `${Date.now()}.${type.split("/")[1]}`;
  const url = await withRetry(() => putObject(key, req.body));
  res.status(201).json({ url });
});
