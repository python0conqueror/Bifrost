import { AdminService } from '../services/admin.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAdminDashboardController = asyncHandler(async (req, res) => {
  const summary = await AdminService.getDashboardSummary();
  return res.status(200).json(new ApiResponse(200, { summary }, 'Admin dashboard metrics retrieved.'));
});

export const getAdminStatisticsController = asyncHandler(async (req, res) => {
  const stats = await AdminService.getStatistics();
  return res.status(200).json(new ApiResponse(200, { statistics: stats }, 'Admin statistics retrieved.'));
});

export const getAdminRecentUsersController = asyncHandler(async (req, res) => {
  const recentUsers = await AdminService.getRecentUsers();
  return res.status(200).json(new ApiResponse(200, { recentUsers }, 'Recently registered users retrieved.'));
});
