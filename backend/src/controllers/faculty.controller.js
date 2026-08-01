import { FacultyService } from '../services/faculty.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getFacultyController = asyncHandler(async (req, res) => {
  const { page, limit, search } = req.query;
  const data = await FacultyService.getFaculty({ page, limit, search });
  return res.status(200).json(new ApiResponse(200, data, 'Faculty list retrieved successfully.'));
});

export const getFacultyByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only view your own faculty profile.');
  }
  const faculty = await FacultyService.getFacultyById(id);
  return res.status(200).json(new ApiResponse(200, { faculty }, 'Faculty profile retrieved successfully.'));
});

export const updateFacultyProfileController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only update your own faculty profile.');
  }

  const profile = await FacultyService.updateFacultyProfile(id, req.body);
  return res.status(200).json(new ApiResponse(200, { facultyProfile: profile }, 'Faculty profile updated.'));
});
