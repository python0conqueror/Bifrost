import { Router } from 'express';
import {
  getAnnouncementsController,
  getAnnouncementByIdController,
  createAnnouncementController,
  updateAnnouncementController,
  deleteAnnouncementController,
} from '../controllers/announcements.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.get('/', getAnnouncementsController);
router.get('/:id', getAnnouncementByIdController);

// Admin-only mutation routes
router.post('/', authenticate, adminOnly, createAnnouncementController);
router.put('/:id', authenticate, adminOnly, updateAnnouncementController);
router.delete('/:id', authenticate, adminOnly, deleteAnnouncementController);

export default router;
