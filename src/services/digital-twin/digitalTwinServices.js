import { buildingsMockData } from '../../mockData/buildingsData';
import { roomsMockData } from '../../mockData/roomsData';
import { navigationMockData } from '../../mockData/navigationData';

export const buildingService = {
  async getBuildings(query = '', category = 'All') {
    await new Promise((r) => setTimeout(r, 150));
    let list = buildingsMockData;
    if (category !== 'All') {
      list = list.filter((b) => b.category === category);
    }
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.code.toLowerCase().includes(q) ||
          b.departments.some((d) => d.toLowerCase().includes(q))
      );
    }
    return list;
  },

  async getBuildingById(id) {
    return buildingsMockData.find((b) => b.id === id);
  },
};

export const roomService = {
  async getRoomsByBuilding(buildingId, floorLevel = null) {
    await new Promise((r) => setTimeout(r, 100));
    let list = roomsMockData.filter((r) => r.buildingId === buildingId);
    if (floorLevel !== null) {
      list = list.filter((r) => r.floorLevel === floorLevel);
    }
    return list;
  },

  async searchRooms(query) {
    const q = query.toLowerCase();
    return roomsMockData.filter(
      (r) =>
        r.roomNumber.toLowerCase().includes(q) ||
        r.buildingName.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
    );
  },
};

export const navigationService = {
  async getWayfindingRoute(fromId, toId) {
    await new Promise((r) => setTimeout(r, 200));
    const found = navigationMockData.routes.find(
      (rt) => rt.fromId === fromId && rt.toId === toId
    );
    if (found) return found;

    // Fallback dynamic route generator
    const fromBldg = buildingsMockData.find((b) => b.id === fromId);
    const toBldg = buildingsMockData.find((b) => b.id === toId);

    return {
      fromId,
      toId,
      destinationRoom: `${toBldg?.code || 'BLDG'}-101`,
      walkingTime: '3 mins',
      distance: '210 meters',
      steps: [
        { instruction: `Exit ${fromBldg?.name || 'current building'} via Main Plaza`, distance: '60m' },
        { instruction: `Follow central pathway towards ${toBldg?.name || 'destination'}`, distance: '120m' },
        { instruction: `Enter ${toBldg?.name || 'building'} Ground Atrium`, distance: '30m' },
      ],
    };
  },
};

export const digitalTwinService = {
  async getLiveMetrics() {
    return {
      totalOccupancy: 1485,
      maxCapacity: 2350,
      occupancyPercentage: 63,
      activeIoTNodes: 142,
      powerConsumption: '410 kW/h',
      networkBandwidth: '98.4 Gbps',
      securityStatus: 'All Zones Normal',
    };
  },
};
