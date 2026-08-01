import { prisma } from '../config/db.js';
import { emitSocketEvent } from '../config/socket.js';
import { ApiError } from '../utils/ApiError.js';

const mockBuses = [
  { id: 'bus-1', routeNumber: 'Route 4 North Express', driver: 'Vikram Singh', currentLatitude: 28.6141, currentLongitude: 77.2092, speed: 28.5, heading: 90, occupancy: 32, status: 'ACTIVE', updatedAt: new Date() },
  { id: 'bus-2', routeNumber: 'Route 2 South Shuttle', driver: 'Rajesh Kumar', currentLatitude: 28.6128, currentLongitude: 77.2081, speed: 0.0, heading: 0, occupancy: 12, status: 'STOPPED', updatedAt: new Date() },
];

export const BusService = {
  async getBuses() {
    try {
      if (prisma) {
        return await prisma.bus.findMany({ orderBy: { routeNumber: 'asc' } });
      }
    } catch {
      // Fallback
    }
    return mockBuses;
  },

  async getBusById(id) {
    try {
      if (prisma) {
        const bus = await prisma.bus.findUnique({ where: { id } });
        if (bus) return bus;
      }
    } catch {
      // Fallback
    }

    const found = mockBuses.find((b) => b.id === id);
    if (!found) throw new ApiError(404, 'Campus bus shuttle not found');
    return found;
  },

  async updateBusLocation(id, { currentLatitude, currentLongitude, speed, heading, occupancy, status }) {
    if (currentLatitude === undefined || currentLongitude === undefined) {
      throw new ApiError(400, 'currentLatitude and currentLongitude are required for GPS telemetry.');
    }

    const lat = parseFloat(currentLatitude);
    const lng = parseFloat(currentLongitude);

    if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      throw new ApiError(400, 'Invalid GPS coordinates provided.');
    }

    try {
      if (prisma) {
        const updated = await prisma.bus.update({
          where: { id },
          data: {
            currentLatitude: lat,
            currentLongitude: lng,
            ...(status ? { status } : {}),
          },
        });
        emitSocketEvent('bus_moved', updated);
        return updated;
      }
    } catch {
      // Fallback
    }

    const index = mockBuses.findIndex((b) => b.id === id);
    if (index === -1) throw new ApiError(404, 'Bus shuttle not found');

    mockBuses[index] = {
      ...mockBuses[index],
      currentLatitude: lat,
      currentLongitude: lng,
      ...(speed !== undefined ? { speed: parseFloat(speed) } : {}),
      ...(heading !== undefined ? { heading: parseInt(heading, 10) } : {}),
      ...(occupancy !== undefined ? { occupancy: parseInt(occupancy, 10) } : {}),
      ...(status ? { status } : {}),
      updatedAt: new Date(),
    };

    emitSocketEvent('bus_moved', mockBuses[index]);
    return mockBuses[index];
  },
};
