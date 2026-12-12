import { Router } from 'express';
import { createTag, listTags } from './tags.service.js';

export const tagsRouter = Router();

tagsRouter.get('/', (_req, res) => {
  res.json(listTags());
});

tagsRouter.post('/', (req, res) => {
  res.status(201).json(createTag(req.body.name));
});
