import { VisitorPassService } from '../services/visitorPass.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getVisitorPassesController = asyncHandler(async (req, res) => {
  const { page, limit, status } = req.query;
  const visitorId = req.user.role === 'ADMIN' ? req.query.visitorId : req.user.id;
  const data = await VisitorPassService.getVisitorPasses({ page, limit, visitorId, status });
  return res.status(200).json(new ApiResponse(200, data, 'Visitor passes retrieved.'));
});

export const getVisitorPassByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const pass = await VisitorPassService.getVisitorPassById(id);
  return res.status(200).json(new ApiResponse(200, { pass }, 'Visitor pass details retrieved.'));
});

export const createVisitorPassController = asyncHandler(async (req, res) => {
  const pass = await VisitorPassService.createVisitorPass(req.user.id, req.body);
  return res.status(201).json(new ApiResponse(201, { pass }, 'Visitor pass request submitted.'));
});

export const updatePassStatusController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const updated = await VisitorPassService.updatePassStatus(id, status);
  return res.status(200).json(new ApiResponse(200, { pass: updated }, `Visitor pass ${status.toLowerCase()}.`));
});

export const deleteVisitorPassController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await VisitorPassService.deleteVisitorPass(id);
  return res.status(200).json(new ApiResponse(200, { pass: deleted }, 'Visitor pass deleted.'));
});
