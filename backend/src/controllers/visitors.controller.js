import { VisitorsService } from '../services/visitors.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getVisitorsController = asyncHandler(async (req, res) => {
  const { page, limit, search } = req.query;
  const data = await VisitorsService.getVisitors({ page, limit, search });
  return res.status(200).json(new ApiResponse(200, data, 'Visitors list retrieved successfully.'));
});

export const getVisitorByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only view your own visitor profile.');
  }
  const visitor = await VisitorsService.getVisitorById(id);
  return res.status(200).json(new ApiResponse(200, { visitor }, 'Visitor profile retrieved successfully.'));
});

export const updateVisitorProfileController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only update your own visitor profile.');
  }

  const profile = await VisitorsService.updateVisitorProfile(id, req.body);
  return res.status(200).json(new ApiResponse(200, { visitorProfile: profile }, 'Visitor profile updated.'));
});
