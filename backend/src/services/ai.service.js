import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

export const AIService = {
  async processChat(userId, { prompt, role = 'STUDENT', conversationHistory = [] }) {
    if (!prompt || !prompt.trim()) {
      throw new ApiError(400, 'Prompt string is required for AI chat endpoint.');
    }

    const cleanPrompt = prompt.trim().toLowerCase();
    let replyText = `I have analyzed your query "${prompt}" for the ${role.toUpperCase()} persona context. All campus telemetry services, Digital Twin maps, and academic records are operating within optimal bounds.`;

    if (cleanPrompt.includes('map') || cleanPrompt.includes('where is') || cleanPrompt.includes('library')) {
      replyText = 'The Central University Library is located at coordinates [28.6145, 77.2095] (Floor 3, Block B). You can view full 2.5D Digital Twin wayfinding in the Campus Map view.';
    } else if (cleanPrompt.includes('bus') || cleanPrompt.includes('shuttle')) {
      replyText = 'Route 4 North Express is currently active at coordinates [28.6141, 77.2092] travelling at 28 km/h. ETA to Gate 2 is 4 minutes.';
    } else if (cleanPrompt.includes('pass') || cleanPrompt.includes('visitor')) {
      replyText = 'Campus visitor passes can be submitted through the Visitor Portal. Upon Admin approval, a QR gate pass ticket is generated automatically.';
    }

    const responsePayload = {
      id: `ai-msg-${Date.now()}`,
      role: 'assistant',
      text: replyText,
      timestamp: new Date().toISOString(),
      model: 'BIFROST Neural Engine v4.2 (Mock LLM)',
    };

    try {
      if (prisma && userId) {
        await prisma.aIConversation.create({
          data: {
            userId,
            message: prompt,
            response: replyText,
          },
        });
      }
    } catch {
      // Fallback
    }

    return responsePayload;
  },
};
