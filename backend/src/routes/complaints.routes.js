import { Router } from 'express';
import {
  getComplaintsController,
  getComplaintByIdController,
  createComplaintController,
  updateComplaintController,
  deleteComplaintController,
} from '../controllers/complaints.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.use(authenticate);

router.get('/', getComplaintsController);
router.get('/:id', getComplaintByIdController);
router.post('/', createComplaintController);
router.put('/:id', adminOnly, updateComplaintController);
router.delete('/:id', adminOnly, deleteComplaintController);

export default router;
