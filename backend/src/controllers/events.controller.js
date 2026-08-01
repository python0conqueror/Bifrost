import { EventsService } from '../services/events.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getEventsController = asyncHandler(async (req, res) => {
  const { page, limit, search, filterTab, sortBy, order } = req.query;
  const data = await EventsService.getEvents({ page, limit, search, filterTab, sortBy, order });
  return res.status(200).json(new ApiResponse(200, data, 'Events retrieved successfully.'));
});

export const getEventByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const event = await EventsService.getEventById(id);
  return res.status(200).json(new ApiResponse(200, { event }, 'Event details retrieved.'));
});

export const createEventController = asyncHandler(async (req, res) => {
  const newEvent = await EventsService.createEvent(req.user.id, req.body);
  return res.status(201).json(new ApiResponse(201, { event: newEvent }, 'Campus event published successfully.'));
});

export const updateEventController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await EventsService.updateEvent(id, req.body);
  return res.status(200).json(new ApiResponse(200, { event: updated }, 'Event updated successfully.'));
});

export const deleteEventController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await EventsService.deleteEvent(id);
  return res.status(200).json(new ApiResponse(200, { event: deleted }, 'Event deleted.'));
});
