import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

const mockAnnouncements = [
  { id: 'anc-1', title: 'Scheduled HVAC Maintenance in Block D', description: 'Central air conditioning will undergo maintenance from 8:00 AM to 12:00 PM.', priority: 'IMPORTANT', department: 'Administration', publishedById: 'usr-admin-01', createdAt: new Date() },
  { id: 'anc-2', title: 'End Semester Final Examination Schedule Published', description: 'Students can check their exam timetable on the portal.', priority: 'URGENT', department: 'Academic Affairs', publishedById: 'usr-admin-01', createdAt: new Date() },
];

export const AnnouncementsService = {
  async getAnnouncements({ page = 1, limit = 10, search = '', department = 'All', priority }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          ...(department && department !== 'All' ? { department } : {}),
          ...(priority ? { priority: priority.toUpperCase() } : {}),
          ...(search
            ? {
                OR: [
                  { title: { contains: search, mode: 'insensitive' } },
                  { description: { contains: search, mode: 'insensitive' } },
                ],
              }
            : {}),
        };

        const [announcements, total] = await Promise.all([
          prisma.announcement.findMany({
            where,
            include: { publishedBy: { select: { id: true, name: true, email: true } } },
            orderBy: { createdAt: 'desc' },
            skip,
            take: limitNum,
          }),
          prisma.announcement.count({ where }),
        ]);

        return { announcements, meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 } };
      }
    } catch {
      // Fallback
    }

    let filtered = [...mockAnnouncements];
    if (department && department !== 'All') {
      filtered = filtered.filter((a) => a.department === department);
    }
    if (search) {
      filtered = filtered.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()) || a.description.toLowerCase().includes(search.toLowerCase()));
    }
    const total = filtered.length;
    const announcements = filtered.slice(skip, skip + limitNum);
    return { announcements, meta: { total, page: pageNum, limit: limitNum, totalPages: 1 } };
  },

  async getAnnouncementById(id) {
    try {
      if (prisma) {
        const announcement = await prisma.announcement.findUnique({
          where: { id },
          include: { publishedBy: { select: { id: true, name: true, email: true } } },
        });
        if (announcement) return announcement;
      }
    } catch {
      // Fallback
    }

    const found = mockAnnouncements.find((a) => a.id === id);
    if (!found) throw new ApiError(404, 'Announcement not found');
    return found;
  },

  async createAnnouncement(publishedById, { title, description, priority = 'NORMAL', department = 'General' }) {
    if (!title || !description) {
      throw new ApiError(400, 'Title and description are required for announcements.');
    }

    try {
      if (prisma) {
        return await prisma.announcement.create({
          data: {
            title,
            description,
            priority: priority.toUpperCase(),
            department,
            publishedById,
          },
          include: { publishedBy: { select: { id: true, name: true, email: true } } },
        });
      }
    } catch {
      // Fallback
    }

    const newAnc = {
      id: `anc-${Date.now()}`,
      title,
      description,
      priority: priority.toUpperCase(),
      department,
      publishedById,
      createdAt: new Date(),
    };
    mockAnnouncements.unshift(newAnc);
    return newAnc;
  },

  async updateAnnouncement(id, updateData) {
    const { title, description, priority, department } = updateData;

    try {
      if (prisma) {
        return await prisma.announcement.update({
          where: { id },
          data: {
            ...(title ? { title } : {}),
            ...(description ? { description } : {}),
            ...(priority ? { priority: priority.toUpperCase() } : {}),
            ...(department ? { department } : {}),
          },
        });
      }
    } catch {
      // Fallback
    }

    const index = mockAnnouncements.findIndex((a) => a.id === id);
    if (index === -1) throw new ApiError(404, 'Announcement not found');
    mockAnnouncements[index] = { ...mockAnnouncements[index], ...updateData };
    return mockAnnouncements[index];
  },

  async deleteAnnouncement(id) {
    try {
      if (prisma) {
        return await prisma.announcement.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockAnnouncements.findIndex((a) => a.id === id);
    if (index === -1) throw new ApiError(404, 'Announcement not found');
    const [deleted] = mockAnnouncements.splice(index, 1);
    return deleted;
  },
};
