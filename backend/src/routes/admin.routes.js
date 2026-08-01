import { Router } from 'express';
import {
  getAdminDashboardController,
  getAdminStatisticsController,
  getAdminRecentUsersController,
} from '../controllers/admin.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.use(authenticate, adminOnly);

router.get('/dashboard', getAdminDashboardController);
router.get('/statistics', getAdminStatisticsController);
router.get('/recent-users', getAdminRecentUsersController);

export default router;
