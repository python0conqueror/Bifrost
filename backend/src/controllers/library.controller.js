import { LibraryService } from '../services/library.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getBooksController = asyncHandler(async (req, res) => {
  const { page, limit, search, category, isbn } = req.query;
  const data = await LibraryService.getBooks({ page, limit, search, category, isbn });
  return res.status(200).json(new ApiResponse(200, data, 'Library catalog retrieved.'));
});

export const getBookByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const book = await LibraryService.getBookById(id);
  return res.status(200).json(new ApiResponse(200, { book }, 'Book details retrieved.'));
});

export const createBookController = asyncHandler(async (req, res) => {
  const newBook = await LibraryService.createBook(req.body);
  return res.status(201).json(new ApiResponse(201, { book: newBook }, 'Book added to catalog.'));
});

export const updateBookController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await LibraryService.updateBook(id, req.body);
  return res.status(200).json(new ApiResponse(200, { book: updated }, 'Book details updated.'));
});

export const deleteBookController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await LibraryService.deleteBook(id);
  return res.status(200).json(new ApiResponse(200, { book: deleted }, 'Book deleted from catalog.'));
});

export const borrowBookController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const borrowed = await LibraryService.borrowBook(id, req.user.id);
  return res.status(200).json(new ApiResponse(200, { book: borrowed }, 'Book borrowed successfully.'));
});

export const returnBookController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const returned = await LibraryService.returnBook(id, req.user.id);
  return res.status(200).json(new ApiResponse(200, { book: returned }, 'Book returned successfully.'));
});

export const reserveBookController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const reservation = await LibraryService.reserveBook(id, req.user.id);
  return res.status(200).json(new ApiResponse(200, { reservation }, 'Book reserved successfully for pickup.'));
});
