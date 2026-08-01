import { Router } from 'express';
import {
  getBusesController,
  getBusByIdController,
  updateBusLocationController,
} from '../controllers/bus.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.get('/', getBusesController);
router.get('/:id', getBusByIdController);
router.put('/:id/location', authenticate, adminOnly, updateBusLocationController);

export default router;
