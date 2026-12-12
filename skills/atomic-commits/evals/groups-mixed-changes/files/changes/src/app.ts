import express from 'express';
import { tagsRouter } from './tags/tags.router.js';
import { tasksRouter } from './tasks/tasks.router.js';

export const app = express();

app.use(express.json());
app.use('/tasks', tasksRouter);
app.use('/tags', tagsRouter);

app.listen(3000);
