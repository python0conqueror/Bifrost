import { Router } from 'express';
import {
  getRoomsController,
  getRoomByIdController,
  createRoomController,
  updateRoomController,
  deleteRoomController,
} from '../controllers/rooms.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.get('/', getRoomsController);
router.get('/:id', getRoomByIdController);

router.post('/', authenticate, adminOnly, createRoomController);
router.put('/:id', authenticate, adminOnly, updateRoomController);
router.delete('/:id', authenticate, adminOnly, deleteRoomController);

export default router;
