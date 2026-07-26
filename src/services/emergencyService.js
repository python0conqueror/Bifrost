import { emergencyMockData } from '../mockData/emergencyData';

export const emergencyService = {
  async getContacts() {
    return emergencyMockData.contacts;
  },

  async triggerSOS(location = 'Current GPS Position') {
    await new Promise((r) => setTimeout(r, 200));
    return {
      sosId: `SOS-${Date.now()}`,
      status: 'DISPATCHED',
      dispatchedUnits: ['Security Mobile Patrol 2', 'Medical First Responder'],
      eta: '2 minutes',
      location,
    };
  },
};
