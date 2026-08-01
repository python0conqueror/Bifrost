import { prisma } from '../config/db.js';
import { emitSocketEvent } from '../config/socket.js';
import { ApiError } from '../utils/ApiError.js';

const mockBuildings = [
  { id: 'bld-cs', name: 'Computer Science Complex', shortCode: 'BLOCK-A', latitude: 28.6139, longitude: 77.209, floors: 5, description: 'Department of Computer Science, AI Research Labs & Supercomputing Cluster', createdAt: new Date() },
  { id: 'bld-lib', name: 'Central University Library', shortCode: 'LIBRARY', latitude: 28.6145, longitude: 77.2095, floors: 4, description: 'Central Digital Twin Library & Media Repository', createdAt: new Date() },
  { id: 'bld-adm', name: 'Administration Building', shortCode: 'ADMIN-HQ', latitude: 28.613, longitude: 77.2085, floors: 3, description: 'Vice Chancellor Office, Admissions & Security Control HQ', createdAt: new Date() },
];

export const BuildingsService = {
  async getBuildings() {
    try {
      if (prisma) {
        return await prisma.building.findMany({
          include: { rooms: true },
          orderBy: { name: 'asc' },
        });
      }
    } catch {
      // Fallback
    }
    return mockBuildings;
  },

  async getBuildingById(id) {
    try {
      if (prisma) {
        const bld = await prisma.building.findUnique({
          where: { id },
          include: { rooms: true },
        });
        if (bld) return bld;
      }
    } catch {
      // Fallback
    }

    const found = mockBuildings.find((b) => b.id === id);
    if (!found) throw new ApiError(404, 'Building not found');
    return found;
  },

  async createBuilding({ name, shortCode, latitude, longitude, floors, description }) {
    if (!name || !shortCode || latitude === undefined || longitude === undefined) {
      throw new ApiError(400, 'Name, shortCode, latitude, and longitude are required.');
    }

    try {
      if (prisma) {
        const bld = await prisma.building.create({
          data: {
            name,
            shortCode: shortCode.toUpperCase(),
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude),
            floors: parseInt(floors, 10) || 1,
            description,
          },
        });
        emitSocketEvent('building_updated', bld);
        return bld;
      }
    } catch {
      // Fallback
    }

    const newBld = { id: `bld-${Date.now()}`, name, shortCode: shortCode.toUpperCase(), latitude: parseFloat(latitude), longitude: parseFloat(longitude), floors: parseInt(floors, 10) || 1, description };
    mockBuildings.push(newBld);
    emitSocketEvent('building_updated', newBld);
    return newBld;
  },

  async updateBuilding(id, updateData) {
    try {
      if (prisma) {
        const updated = await prisma.building.update({ where: { id }, data: updateData });
        emitSocketEvent('building_updated', updated);
        return updated;
      }
    } catch {
      // Fallback
    }

    const index = mockBuildings.findIndex((b) => b.id === id);
    if (index === -1) throw new ApiError(404, 'Building not found');
    mockBuildings[index] = { ...mockBuildings[index], ...updateData };
    emitSocketEvent('building_updated', mockBuildings[index]);
    return mockBuildings[index];
  },

  async deleteBuilding(id) {
    try {
      if (prisma) {
        return await prisma.building.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockBuildings.findIndex((b) => b.id === id);
    if (index === -1) throw new ApiError(404, 'Building not found');
    const [deleted] = mockBuildings.splice(index, 1);
    return deleted;
  },
};
