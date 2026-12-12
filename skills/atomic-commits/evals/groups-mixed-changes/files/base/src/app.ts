import express from 'express';
import { tasksRouter } from './tasks/tasks.router.js';

export const app = express();

app.use(express.json());
app.use('/tasks', tasksRouter);

app.listen(3000);
