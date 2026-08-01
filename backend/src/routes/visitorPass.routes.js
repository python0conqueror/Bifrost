import { Router } from 'express';
import {
  getVisitorPassesController,
  getVisitorPassByIdController,
  createVisitorPassController,
  updatePassStatusController,
  deleteVisitorPassController,
} from '../controllers/visitorPass.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.use(authenticate);

router.get('/', getVisitorPassesController);
router.get('/:id', getVisitorPassByIdController);
router.post('/', createVisitorPassController);
router.put('/:id', adminOnly, updatePassStatusController);
router.delete('/:id', adminOnly, deleteVisitorPassController);

export default router;
