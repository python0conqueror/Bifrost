import { Router } from 'express';
import {
  getVisitorsController,
  getVisitorByIdController,
  updateVisitorProfileController,
} from '../controllers/visitors.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.use(authenticate);

router.get('/', adminOnly, getVisitorsController);
router.get('/:id', getVisitorByIdController);
router.put('/:id', updateVisitorProfileController);

export default router;
