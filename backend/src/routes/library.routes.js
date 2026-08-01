import { Router } from 'express';
import {
  getBooksController,
  getBookByIdController,
  createBookController,
  updateBookController,
  deleteBookController,
  borrowBookController,
  returnBookController,
  reserveBookController,
} from '../controllers/library.controller.js';
import { authenticate } from '../middleware/authenticate.js';
import { adminOnly } from '../middleware/adminOnly.js';

const router = Router();

router.get('/', getBooksController);
router.get('/:id', getBookByIdController);

// Authenticated Student/Faculty/Admin borrowing & reservation routes
router.post('/:id/borrow', authenticate, borrowBookController);
router.post('/:id/return', authenticate, returnBookController);
router.post('/:id/reserve', authenticate, reserveBookController);

// Admin-only library catalog management routes
router.post('/', authenticate, adminOnly, createBookController);
router.put('/:id', authenticate, adminOnly, updateBookController);
router.delete('/:id', authenticate, adminOnly, deleteBookController);

export default router;
