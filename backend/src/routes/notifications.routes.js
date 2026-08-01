import { Router } from 'express';
import {
  getNotificationsController,
  markAsReadController,
  markAllAsReadController,
  deleteNotificationController,
  clearAllNotificationsController,
} from '../controllers/notifications.controller.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

router.use(authenticate);

router.get('/', getNotificationsController);
router.put('/read-all', markAllAsReadController);
router.put('/:id/read', markAsReadController);
router.delete('/clear-all', clearAllNotificationsController);
router.delete('/:id', deleteNotificationController);

export default router;
