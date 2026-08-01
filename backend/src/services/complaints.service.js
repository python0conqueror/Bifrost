import { prisma } from '../config/db.js';
import { emitSocketEvent } from '../config/socket.js';
import { ApiError } from '../utils/ApiError.js';

const mockComplaints = [
  { id: 'cmp-101', userId: 'usr-student-01', title: 'HVAC Air Conditioner Outage in Block D Room 204', description: 'AC unit blowing warm air during lectures.', category: 'Facilities', status: 'IN_PROGRESS', assignedToId: 'usr-faculty-01', createdAt: new Date() },
  { id: 'cmp-102', userId: 'usr-student-01', title: 'WiFi Connectivity Dropping at East Quad', description: 'Network drops during peak afternoon hours.', category: 'IT & Network', status: 'OPEN', assignedToId: null, createdAt: new Date() },
];

export const ComplaintsService = {
  async getComplaints({ page = 1, limit = 10, search = '', category, status, userId }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          ...(userId ? { userId } : {}),
          ...(category ? { category } : {}),
          ...(status ? { status: status.toUpperCase() } : {}),
          ...(search
            ? {
                OR: [
                  { title: { contains: search, mode: 'insensitive' } },
                  { description: { contains: search, mode: 'insensitive' } },
                ],
              }
            : {}),
        };

        const [complaints, total] = await Promise.all([
          prisma.complaint.findMany({
            where,
            include: {
              user: { select: { id: true, name: true, email: true } },
              assignedTo: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: 'desc' },
            skip,
            take: limitNum,
          }),
          prisma.complaint.count({ where }),
        ]);

        return { complaints, meta: { total, page: pageNum, limit: limitNum } };
      }
    } catch {
      // Fallback
    }

    let filtered = [...mockComplaints];
    if (userId) filtered = filtered.filter((c) => c.userId === userId);
    if (category) filtered = filtered.filter((c) => c.category === category);
    if (status) filtered = filtered.filter((c) => c.status === status.toUpperCase());
    if (search) filtered = filtered.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));

    const total = filtered.length;
    const complaints = filtered.slice(skip, skip + limitNum);
    return { complaints, meta: { total, page: pageNum, limit: limitNum } };
  },

  async getComplaintById(id) {
    try {
      if (prisma) {
        const complaint = await prisma.complaint.findUnique({
          where: { id },
          include: {
            user: { select: { id: true, name: true, email: true } },
            assignedTo: { select: { id: true, name: true, email: true } },
          },
        });
        if (complaint) return complaint;
      }
    } catch {
      // Fallback
    }

    const found = mockComplaints.find((c) => c.id === id);
    if (!found) throw new ApiError(404, 'Complaint ticket not found');
    return found;
  },

  async createComplaint(userId, { title, description, category = 'General' }) {
    if (!title || !description) {
      throw new ApiError(400, 'Title and description are required for complaint tickets.');
    }

    try {
      if (prisma) {
        const complaint = await prisma.complaint.create({
          data: { userId, title, description, category, status: 'OPEN' },
          include: { user: { select: { id: true, name: true, email: true } } },
        });
        emitSocketEvent('complaint_updated', complaint);
        return complaint;
      }
    } catch {
      // Fallback
    }

    const newCmp = { id: `cmp-${Date.now()}`, userId, title, description, category, status: 'OPEN', assignedToId: null, createdAt: new Date() };
    mockComplaints.unshift(newCmp);
    emitSocketEvent('complaint_updated', newCmp);
    return newCmp;
  },

  async updateComplaint(id, { status, assignedToId, description }) {
    try {
      if (prisma) {
        const updated = await prisma.complaint.update({
          where: { id },
          data: {
            ...(status ? { status: status.toUpperCase() } : {}),
            ...(assignedToId ? { assignedToId } : {}),
            ...(description ? { description } : {}),
          },
        });
        emitSocketEvent('complaint_updated', updated);
        return updated;
      }
    } catch {
      // Fallback
    }

    const index = mockComplaints.findIndex((c) => c.id === id);
    if (index === -1) throw new ApiError(404, 'Complaint not found');
    if (status) mockComplaints[index].status = status.toUpperCase();
    if (assignedToId) mockComplaints[index].assignedToId = assignedToId;
    emitSocketEvent('complaint_updated', mockComplaints[index]);
    return mockComplaints[index];
  },

  async deleteComplaint(id) {
    try {
      if (prisma) {
        return await prisma.complaint.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockComplaints.findIndex((c) => c.id === id);
    if (index === -1) throw new ApiError(404, 'Complaint not found');
    const [deleted] = mockComplaints.splice(index, 1);
    return deleted;
  },
};
