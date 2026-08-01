import { AnnouncementsService } from '../services/announcements.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAnnouncementsController = asyncHandler(async (req, res) => {
  const { page, limit, search, department, priority } = req.query;
  const data = await AnnouncementsService.getAnnouncements({ page, limit, search, department, priority });
  return res.status(200).json(new ApiResponse(200, data, 'Announcements retrieved successfully.'));
});

export const getAnnouncementByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const announcement = await AnnouncementsService.getAnnouncementById(id);
  return res.status(200).json(new ApiResponse(200, { announcement }, 'Announcement details retrieved.'));
});

export const createAnnouncementController = asyncHandler(async (req, res) => {
  const newAnc = await AnnouncementsService.createAnnouncement(req.user.id, req.body);
  return res.status(201).json(new ApiResponse(201, { announcement: newAnc }, 'Notice broadcasted successfully.'));
});

export const updateAnnouncementController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await AnnouncementsService.updateAnnouncement(id, req.body);
  return res.status(200).json(new ApiResponse(200, { announcement: updated }, 'Announcement updated.'));
});

export const deleteAnnouncementController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await AnnouncementsService.deleteAnnouncement(id);
  return res.status(200).json(new ApiResponse(200, { announcement: deleted }, 'Announcement deleted.'));
});
