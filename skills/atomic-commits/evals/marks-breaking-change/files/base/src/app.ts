import express from 'express';
import { sessionRouter } from './auth/session.router.js';

export const app = express();

app.use(express.json());
app.use('/users/session', sessionRouter);

app.listen(3000);
