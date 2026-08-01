import { Router } from 'express';
import {
  getEventsController,
  getEventByIdController,
  createEventController,
  updateEventController,
  deleteEventController,
} from '../controllers/events.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.get('/', getEventsController);
router.get('/:id', getEventByIdController);

// Admin-only mutation routes
router.post('/', authenticate, adminOnly, createEventController);
router.put('/:id', authenticate, adminOnly, updateEventController);
router.delete('/:id', authenticate, adminOnly, deleteEventController);

export default router;
