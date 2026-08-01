import { Router } from 'express';
import {
  getStudentsController,
  getStudentByIdController,
  updateStudentProfileController,
} from '../controllers/students.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.use(authenticate);

router.get('/', adminOnly, getStudentsController);
router.get('/:id', getStudentByIdController);
router.put('/:id', updateStudentProfileController);

export default router;
