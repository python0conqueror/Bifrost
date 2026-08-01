import { BookingsService } from '../services/bookings.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getBookingsController = asyncHandler(async (req, res) => {
  const { page, limit, roomId, status } = req.query;
  // Students and Faculty see their own bookings; Admins see all
  const userId = req.user.role === 'ADMIN' ? req.query.userId : req.user.id;
  const data = await BookingsService.getBookings({ page, limit, roomId, userId, status });
  return res.status(200).json(new ApiResponse(200, data, 'Bookings list retrieved.'));
});

export const getBookingByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const booking = await BookingsService.getBookingById(id);
  return res.status(200).json(new ApiResponse(200, { booking }, 'Booking details retrieved.'));
});

export const createBookingController = asyncHandler(async (req, res) => {
  const newBooking = await BookingsService.createBooking(req.user.id, req.body);
  return res.status(201).json(new ApiResponse(201, { booking: newBooking }, 'Facility booking request submitted.'));
});

export const updateBookingStatusController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await BookingsService.updateBookingStatus(id, req.body);
  return res.status(200).json(new ApiResponse(200, { booking: updated }, 'Booking updated.'));
});

export const deleteBookingController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await BookingsService.deleteBooking(id, req.user.id, req.user.role);
  return res.status(200).json(new ApiResponse(200, { booking: deleted }, 'Booking cancelled.'));
});
