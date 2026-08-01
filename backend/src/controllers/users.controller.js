import { UsersService } from '../services/users.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getUsersController = asyncHandler(async (req, res) => {
  const { page, limit, search, role, department, sortBy, order } = req.query;
  const result = await UsersService.getUsers({ page, limit, search, role, department, sortBy, order });
  return res.status(200).json(new ApiResponse(200, result, 'Users list retrieved successfully.'));
});

export const getUserByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  // Non-admin can only access own profile
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only view your own user profile.');
  }

  const user = await UsersService.getUserById(id);
  return res.status(200).json(new ApiResponse(200, { user }, 'User profile retrieved successfully.'));
});

export const createUserController = asyncHandler(async (req, res) => {
  const { name, email, password, role, department, phone } = req.body;
  const newUser = await UsersService.createUser({ name, email, password, role, department, phone });
  return res.status(201).json(new ApiResponse(201, { user: newUser }, 'User created successfully.'));
});

export const updateUserController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'ADMIN' && req.user.id !== id) {
    throw new ApiError(403, 'Forbidden: You can only update your own profile.');
  }

  const updated = await UsersService.updateUser(id, req.body);
  return res.status(200).json(new ApiResponse(200, { user: updated }, 'User profile updated successfully.'));
});

export const deleteUserController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await UsersService.deleteUser(id, req.user.id);
  return res.status(200).json(new ApiResponse(200, { user: deleted }, 'User deactivated successfully.'));
});
