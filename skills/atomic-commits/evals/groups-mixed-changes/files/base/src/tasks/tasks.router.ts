import { Router } from 'express';
import { createTask, listTasks } from './tasks.service.js';

export const tasksRouter = Router();

tasksRouter.get('/', (req, res) => {
  const page = Number(req.query.page ?? 1);
  const pageSize = Number(req.query.pageSize ?? 20);
  res.json(listTasks(page, pageSize));
});

tasksRouter.post('/', (req, res) => {
  res.status(201).json(createTask(req.body.title));
});
