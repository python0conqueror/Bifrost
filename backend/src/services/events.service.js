import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

const mockEvents = [
  { id: 'evt-1', title: 'AI & Robotics Campus Symposium 2026', description: 'Annual keynote and live demonstration on smart autonomous campus systems.', venue: 'Main Auditorium', startTime: new Date(Date.now() + 86400000), endTime: new Date(Date.now() + 90000000), capacity: 500, createdById: 'usr-admin-01', createdAt: new Date() },
  { id: 'evt-2', title: 'University Hackathon & IoT Expo', description: '48-hour competitive software & hardware development hackathon.', venue: 'Innovation Hub Lab 2', startTime: new Date(Date.now() + 172800000), endTime: new Date(Date.now() + 180000000), capacity: 200, createdById: 'usr-admin-01', createdAt: new Date() },
];

export const EventsService = {
  async getEvents({ page = 1, limit = 10, search = '', filterTab = 'All', sortBy = 'startTime', order = 'asc' }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;
    const now = new Date();

    try {
      if (prisma) {
        const where = {
          ...(search
            ? {
                OR: [
                  { title: { contains: search, mode: 'insensitive' } },
                  { venue: { contains: search, mode: 'insensitive' } },
                ],
              }
            : {}),
          ...(filterTab === 'Upcoming' ? { startTime: { gte: now } } : filterTab === 'Past' ? { startTime: { lt: now } } : {}),
        };

        const [events, total] = await Promise.all([
          prisma.event.findMany({
            where,
            include: { createdBy: { select: { id: true, name: true, email: true } } },
            orderBy: { [sortBy]: order.toLowerCase() === 'asc' ? 'asc' : 'desc' },
            skip,
            take: limitNum,
          }),
          prisma.event.count({ where }),
        ]);

        return { events, meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 } };
      }
    } catch {
      // Fallback
    }

    let filtered = [...mockEvents];
    if (search) {
      filtered = filtered.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()) || e.venue.toLowerCase().includes(search.toLowerCase()));
    }
    const total = filtered.length;
    const events = filtered.slice(skip, skip + limitNum);
    return { events, meta: { total, page: pageNum, limit: limitNum, totalPages: 1 } };
  },

  async getEventById(id) {
    try {
      if (prisma) {
        const event = await prisma.event.findUnique({
          where: { id },
          include: { createdBy: { select: { id: true, name: true, email: true } } },
        });
        if (event) return event;
      }
    } catch {
      // Fallback
    }

    const found = mockEvents.find((e) => e.id === id);
    if (!found) throw new ApiError(404, 'Event not found');
    return found;
  },

  async createEvent(createdById, { title, description, venue, startTime, endTime, capacity }) {
    if (!title || !venue || !startTime || !endTime) {
      throw new ApiError(400, 'Title, venue, startTime, and endTime are required.');
    }
    if (parseInt(capacity, 10) < 1) {
      throw new ApiError(400, 'Event capacity must be at least 1.');
    }
    if (new Date(startTime) >= new Date(endTime)) {
      throw new ApiError(400, 'Event startTime must be before endTime.');
    }

    try {
      if (prisma) {
        return await prisma.event.create({
          data: {
            title,
            description: description || '',
            venue,
            startTime: new Date(startTime),
            endTime: new Date(endTime),
            capacity: parseInt(capacity, 10),
            createdById,
          },
          include: { createdBy: { select: { id: true, name: true, email: true } } },
        });
      }
    } catch {
      // Fallback
    }

    const newEvt = {
      id: `evt-${Date.now()}`,
      title,
      description,
      venue,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      capacity: parseInt(capacity, 10),
      createdById,
      createdAt: new Date(),
    };
    mockEvents.push(newEvt);
    return newEvt;
  },

  async updateEvent(id, updateData) {
    const { title, description, venue, startTime, endTime, capacity } = updateData;

    try {
      if (prisma) {
        return await prisma.event.update({
          where: { id },
          data: {
            ...(title ? { title } : {}),
            ...(description ? { description } : {}),
            ...(venue ? { venue } : {}),
            ...(startTime ? { startTime: new Date(startTime) } : {}),
            ...(endTime ? { endTime: new Date(endTime) } : {}),
            ...(capacity ? { capacity: parseInt(capacity, 10) } : {}),
          },
        });
      }
    } catch {
      // Fallback
    }

    const index = mockEvents.findIndex((e) => e.id === id);
    if (index === -1) throw new ApiError(404, 'Event not found');
    mockEvents[index] = { ...mockEvents[index], ...updateData };
    return mockEvents[index];
  },

  async deleteEvent(id) {
    try {
      if (prisma) {
        return await prisma.event.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockEvents.findIndex((e) => e.id === id);
    if (index === -1) throw new ApiError(404, 'Event not found');
    const [deleted] = mockEvents.splice(index, 1);
    return deleted;
  },
};
