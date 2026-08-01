import { ComplaintsService } from '../services/complaints.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getComplaintsController = asyncHandler(async (req, res) => {
  const { page, limit, search, category, status } = req.query;
  const userId = req.user.role === 'ADMIN' ? req.query.userId : req.user.id;
  const data = await ComplaintsService.getComplaints({ page, limit, search, category, status, userId });
  return res.status(200).json(new ApiResponse(200, data, 'Complaints retrieved.'));
});

export const getComplaintByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const complaint = await ComplaintsService.getComplaintById(id);
  return res.status(200).json(new ApiResponse(200, { complaint }, 'Complaint details retrieved.'));
});

export const createComplaintController = asyncHandler(async (req, res) => {
  const newCmp = await ComplaintsService.createComplaint(req.user.id, req.body);
  return res.status(201).json(new ApiResponse(201, { complaint: newCmp }, 'Complaint ticket created.'));
});

export const updateComplaintController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await ComplaintsService.updateComplaint(id, req.body);
  return res.status(200).json(new ApiResponse(200, { complaint: updated }, 'Complaint updated.'));
});

export const deleteComplaintController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await ComplaintsService.deleteComplaint(id);
  return res.status(200).json(new ApiResponse(200, { complaint: deleted }, 'Complaint ticket deleted.'));
});
