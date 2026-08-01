import { Router } from 'express';
import { postAIChatController } from '../controllers/ai.controller.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

router.post('/chat', authenticate, postAIChatController);

export default router;
