import { StudentsService } from '../services/students.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getStudentsController = asyncHandler(async (req, res) => {
  const { page, limit, search } = req.query;
  const data = await StudentsService.getStudents({ page, limit, search });
  return res.status(200).json(new ApiResponse(200, data, 'Students list retrieved successfully.'));
});

export const getStudentByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only view your own student profile.');
  }
  const student = await StudentsService.getStudentById(id);
  return res.status(200).json(new ApiResponse(200, { student }, 'Student profile retrieved successfully.'));
});

export const updateStudentProfileController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only update your own student profile.');
  }

  const profile = await StudentsService.updateStudentProfile(id, req.body);
  return res.status(200).json(new ApiResponse(200, { studentProfile: profile }, 'Student profile updated.'));
});
