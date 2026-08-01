import { BuildingsService } from '../services/buildings.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getBuildingsController = asyncHandler(async (req, res) => {
  const buildings = await BuildingsService.getBuildings();
  return res.status(200).json(new ApiResponse(200, { buildings }, 'Digital Twin campus buildings retrieved.'));
});

export const getBuildingByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const building = await BuildingsService.getBuildingById(id);
  return res.status(200).json(new ApiResponse(200, { building }, 'Building details retrieved.'));
});

export const createBuildingController = asyncHandler(async (req, res) => {
  const building = await BuildingsService.createBuilding(req.body);
  return res.status(201).json(new ApiResponse(201, { building }, 'Building added to campus map.'));
});

export const updateBuildingController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await BuildingsService.updateBuilding(id, req.body);
  return res.status(200).json(new ApiResponse(200, { building: updated }, 'Building updated.'));
});

export const deleteBuildingController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await BuildingsService.deleteBuilding(id);
  return res.status(200).json(new ApiResponse(200, { building: deleted }, 'Building deleted from campus map.'));
});
