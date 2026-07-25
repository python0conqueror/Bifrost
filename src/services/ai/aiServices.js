import { aiMockResponses, aiPromptsByPage } from '../../mockData/aiData';

/**
 * FUTURE API INTEGRATION STRATEGY:
 * To replace mock responses with real AI APIs (OpenAI, Gemini, Claude, Ollama, FastAPI backend):
 * Modify ONLY the `sendMessage` function inside this `aiService` file.
 * All UI components (AIChatWindow, AIAssistantWidget, FloatingAIButton) consume `aiService.sendMessage()`
 * and require ZERO code modifications.
 */
export const aiService = {
  async sendMessage(messageText, context = {}) {
    // Simulate network delay & streaming setup
    await new Promise((r) => setTimeout(r, 600));

    const lower = messageText.toLowerCase();
    let responseObj = aiMockResponses.default;

    if (lower.includes('room') || lower.includes('classroom') || lower.includes('empty')) {
      responseObj = aiMockResponses.classroom;
    } else if (lower.includes('schedule') || lower.includes('class') || lower.includes('timetable')) {
      responseObj = aiMockResponses.schedule;
    } else if (lower.includes('bus') || lower.includes('eta') || lower.includes('transit')) {
      responseObj = aiMockResponses.bus;
    } else if (lower.includes('book') || lower.includes('library') || lower.includes('read')) {
      responseObj = aiMockResponses.library;
    } else if (lower.includes('canteen') || lower.includes('lunch') || lower.includes('food')) {
      responseObj = aiMockResponses.canteen;
    }

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      text: `${responseObj.text} (Tailored for ${context.role || 'Student'} on ${context.pathname || 'Portal'})`,
      actionCard: responseObj.actionCard || null,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  },
};

export const promptService = {
  getSuggestedPrompts(pathname = '/', role = 'student') {
    const pagePrompts = aiPromptsByPage[pathname] || aiPromptsByPage.default;
    return pagePrompts;
  },
};

export const contextService = {
  getCurrentContext(pathname = '/', user = null) {
    return {
      pathname,
      role: user?.role || 'student',
      userName: user?.name || 'Alex Johnson',
      timestamp: new Date().toISOString(),
    };
  },
};

const STORAGE_CHAT_KEY = 'bifrost_ai_chat_history';

export const conversationService = {
  getHistory() {
    try {
      const data = localStorage.getItem(STORAGE_CHAT_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveHistory(messages) {
    localStorage.setItem(STORAGE_CHAT_KEY, JSON.stringify(messages));
  },

  clearHistory() {
    localStorage.removeItem(STORAGE_CHAT_KEY);
  },
};
