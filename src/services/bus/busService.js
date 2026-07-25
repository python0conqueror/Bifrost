import { busMockData } from '../../mockData/busData';

export const busService = {
  async getRoutes() {
    await new Promise((r) => setTimeout(r, 200));
    return busMockData.routes;
  },

  async getRouteById(id) {
    return busMockData.routes.find((r) => r.id === id);
  },
};
