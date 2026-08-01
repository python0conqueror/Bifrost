import { BusService } from '../services/bus.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getBusesController = asyncHandler(async (req, res) => {
  const buses = await BusService.getBuses();
  return res.status(200).json(new ApiResponse(200, { buses }, 'Campus bus telemetry retrieved.'));
});

export const getBusByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const bus = await BusService.getBusById(id);
  return res.status(200).json(new ApiResponse(200, { bus }, 'Bus telemetry details retrieved.'));
});

export const updateBusLocationController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updatedBus = await BusService.updateBusLocation(id, req.body);
  return res.status(200).json(new ApiResponse(200, { bus: updatedBus }, 'Bus GPS telemetry updated & broadcasted.'));
});
