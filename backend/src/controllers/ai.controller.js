import { AIService } from '../services/ai.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const postAIChatController = asyncHandler(async (req, res) => {
  const { prompt, role, conversationHistory } = req.body;
  const userId = req.user?.id || 'usr-anonymous';
  const userRole = role || req.user?.role || 'STUDENT';

  const response = await AIService.processChat(userId, {
    prompt,
    role: userRole,
    conversationHistory,
  });

  return res.status(200).json(new ApiResponse(200, { message: response }, 'AI query processed successfully.'));
});
