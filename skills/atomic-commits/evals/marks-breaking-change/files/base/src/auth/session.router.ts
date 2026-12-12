import { Router } from 'express';
import { createSession } from './session.service.js';

export const sessionRouter = Router();

sessionRouter.post('/', (req, res) => {
  const session = createSession(req.body.email, req.body.password);
  if (!session) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }
  res.status(201).json(session);
});
