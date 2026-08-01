import { Router } from 'express';
import {
  getBuildingsController,
  getBuildingByIdController,
  createBuildingController,
  updateBuildingController,
  deleteBuildingController,
} from '../controllers/buildings.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.get('/', getBuildingsController);
router.get('/:id', getBuildingByIdController);

router.post('/', authenticate, adminOnly, createBuildingController);
router.put('/:id', authenticate, adminOnly, updateBuildingController);
router.delete('/:id', authenticate, adminOnly, deleteBuildingController);

export default router;
