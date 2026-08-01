import { NotificationsService } from '../services/notifications.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getNotificationsController = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;
  const data = await NotificationsService.getNotifications(req.user.id, { page, limit });
  return res.status(200).json(new ApiResponse(200, data, 'User notifications retrieved.'));
});

export const markAsReadController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const notif = await NotificationsService.markAsRead(id, req.user.id);
  return res.status(200).json(new ApiResponse(200, { notification: notif }, 'Notification marked as read.'));
});

export const markAllAsReadController = asyncHandler(async (req, res) => {
  await NotificationsService.markAllAsRead(req.user.id);
  return res.status(200).json(new ApiResponse(200, null, 'All notifications marked as read.'));
});

export const deleteNotificationController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await NotificationsService.deleteNotification(id, req.user.id);
  return res.status(200).json(new ApiResponse(200, null, 'Notification deleted.'));
});

export const clearAllNotificationsController = asyncHandler(async (req, res) => {
  await NotificationsService.clearAll(req.user.id);
  return res.status(200).json(new ApiResponse(200, null, 'Notifications cleared.'));
});
