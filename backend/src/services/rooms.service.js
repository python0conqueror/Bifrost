import { prisma } from '../config/db.js';
import { emitSocketEvent } from '../config/socket.js';
import { ApiError } from '../utils/ApiError.js';

const mockRooms = [
  { id: 'rm-101', buildingId: 'bld-cs', roomNumber: '101', floor: 1, capacity: 40, roomType: 'Lecture Hall', isAvailable: true, createdAt: new Date() },
  { id: 'rm-204', buildingId: 'bld-cs', roomNumber: '204', floor: 2, capacity: 60, roomType: 'Computer Lab', isAvailable: true, createdAt: new Date() },
  { id: 'rm-302', buildingId: 'bld-lib', roomNumber: '302', floor: 3, capacity: 25, roomType: 'Study Room', isAvailable: false, createdAt: new Date() },
];

export const RoomsService = {
  async getRooms({ buildingId, roomType, isAvailable, search }) {
    try {
      if (prisma) {
        const where = {
          ...(buildingId ? { buildingId } : {}),
          ...(roomType ? { roomType } : {}),
          ...(isAvailable !== undefined ? { isAvailable: isAvailable === 'true' } : {}),
          ...(search ? { roomNumber: { contains: search, mode: 'insensitive' } } : {}),
        };

        return await prisma.room.findMany({
          where,
          include: { building: { select: { id: true, name: true, shortCode: true } } },
          orderBy: { roomNumber: 'asc' },
        });
      }
    } catch {
      // Fallback
    }

    let filtered = [...mockRooms];
    if (buildingId) filtered = filtered.filter((r) => r.buildingId === buildingId);
    if (roomType) filtered = filtered.filter((r) => r.roomType === roomType);
    if (isAvailable !== undefined) filtered = filtered.filter((r) => r.isAvailable === (isAvailable === 'true'));
    return filtered;
  },

  async getRoomById(id) {
    try {
      if (prisma) {
        const room = await prisma.room.findUnique({
          where: { id },
          include: { building: true, bookings: true },
        });
        if (room) return room;
      }
    } catch {
      // Fallback
    }

    const found = mockRooms.find((r) => r.id === id);
    if (!found) throw new ApiError(404, 'Room not found');
    return found;
  },

  async createRoom({ buildingId, roomNumber, floor, capacity, roomType, isAvailable = true }) {
    if (!buildingId || !roomNumber || capacity === undefined) {
      throw new ApiError(400, 'Building ID, roomNumber, and capacity are required.');
    }
    if (parseInt(capacity, 10) < 1) {
      throw new ApiError(400, 'Room capacity must be at least 1.');
    }

    try {
      if (prisma) {
        const room = await prisma.room.create({
          data: {
            buildingId,
            roomNumber,
            floor: parseInt(floor, 10) || 1,
            capacity: parseInt(capacity, 10),
            roomType: roomType || 'Standard Classroom',
            isAvailable: Boolean(isAvailable),
          },
        });
        emitSocketEvent('room_updated', room);
        return room;
      }
    } catch {
      // Fallback
    }

    const newRoom = { id: `rm-${Date.now()}`, buildingId, roomNumber, floor: parseInt(floor, 10) || 1, capacity: parseInt(capacity, 10), roomType: roomType || 'Classroom', isAvailable: Boolean(isAvailable) };
    mockRooms.push(newRoom);
    emitSocketEvent('room_updated', newRoom);
    return newRoom;
  },

  async updateRoom(id, updateData) {
    try {
      if (prisma) {
        const updated = await prisma.room.update({ where: { id }, data: updateData });
        emitSocketEvent('room_updated', updated);
        return updated;
      }
    } catch {
      // Fallback
    }

    const index = mockRooms.findIndex((r) => r.id === id);
    if (index === -1) throw new ApiError(404, 'Room not found');
    mockRooms[index] = { ...mockRooms[index], ...updateData };
    emitSocketEvent('room_updated', mockRooms[index]);
    return mockRooms[index];
  },

  async deleteRoom(id) {
    try {
      if (prisma) {
        return await prisma.room.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockRooms.findIndex((r) => r.id === id);
    if (index === -1) throw new ApiError(404, 'Room not found');
    const [deleted] = mockRooms.splice(index, 1);
    return deleted;
  },
};
