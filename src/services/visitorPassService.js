import { visitorPassMockData } from '../mockData/visitorPassData';

export const visitorPassService = {
  async getPasses() {
    return visitorPassMockData;
  },

  async createPass(passData) {
    await new Promise((r) => setTimeout(r, 200));
    const newPass = {
      id: `VP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      ...passData,
      status: 'Approved',
      qrCode: `VP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    };
    visitorPassMockData.unshift(newPass);
    return newPass;
  },
};
