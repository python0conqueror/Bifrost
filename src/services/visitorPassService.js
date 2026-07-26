import { visitorPassMockData } from '../mockData/visitorPassData';

export const visitorPassService = {
  async getPasses() {
    return visitorPassMockData;
  },

  async createPass(passData) {
    await new Promise((r) => setTimeout(r, 200));
    const now = new Date();
    const requestId = `VP-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newPass = {
      id: requestId,
      ...passData,
      status: 'PENDING ADMIN APPROVAL',
      submittedAt: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      message: 'Your request has been forwarded to the Campus Administration for review.',
      qrCode: requestId,
    };
    visitorPassMockData.unshift(newPass);
    return newPass;
  },
};
