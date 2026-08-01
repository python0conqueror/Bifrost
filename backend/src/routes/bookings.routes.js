import { Router } from 'express';
import {
  getBookingsController,
  getBookingByIdController,
  createBookingController,
  updateBookingStatusController,
  deleteBookingController,
} from '../controllers/bookings.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.use(authenticate);

router.get('/', getBookingsController);
router.get('/:id', getBookingByIdController);
router.post('/', createBookingController);
router.put('/:id', updateBookingStatusController);
router.delete('/:id', deleteBookingController);

export default router;
