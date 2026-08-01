import { RoomsService } from '../services/rooms.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getRoomsController = asyncHandler(async (req, res) => {
  const { buildingId, roomType, isAvailable, search } = req.query;
  const rooms = await RoomsService.getRooms({ buildingId, roomType, isAvailable, search });
  return res.status(200).json(new ApiResponse(200, { rooms }, 'Campus rooms list retrieved.'));
});

export const getRoomByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const room = await RoomsService.getRoomById(id);
  return res.status(200).json(new ApiResponse(200, { room }, 'Room details retrieved.'));
});

export const createRoomController = asyncHandler(async (req, res) => {
  const room = await RoomsService.createRoom(req.body);
  return res.status(201).json(new ApiResponse(201, { room }, 'Room created successfully.'));
});

export const updateRoomController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await RoomsService.updateRoom(id, req.body);
  return res.status(200).json(new ApiResponse(200, { room: updated }, 'Room details updated.'));
});

export const deleteRoomController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await RoomsService.deleteRoom(id);
  return res.status(200).json(new ApiResponse(200, { room: deleted }, 'Room deleted.'));
});
