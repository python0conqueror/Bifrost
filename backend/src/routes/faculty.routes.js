import { Router } from 'express';
import {
  getFacultyController,
  getFacultyByIdController,
  updateFacultyProfileController,
} from '../controllers/faculty.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.use(authenticate);

router.get('/', adminOnly, getFacultyController);
router.get('/:id', getFacultyByIdController);
router.put('/:id', updateFacultyProfileController);

export default router;
