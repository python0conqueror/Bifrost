export const aiService = {
  async askAI(prompt, context = {}) {
    return {
      response: `BIFROST Core AI processed query for role: ${context.role || 'user'}.`,
      suggestions: ['View campus map', 'Check upcoming schedule'],
    };
  },
};
