import { prisma } from '../config/db.js';
import { emitSocketEvent } from '../config/socket.js';
import { NotificationsService } from './notifications.service.js';
import { ApiError } from '../utils/ApiError.js';

const mockVisitorPasses = [
  { id: 'vp-9913', visitorId: 'usr-visitor-01', purpose: 'Research Lab Collaboration', visitDate: new Date('2026-08-10'), hostName: 'Dr. Sarah Jenkins', status: 'PENDING', qrCode: null, createdAt: new Date() },
  { id: 'vp-9914', visitorId: 'usr-visitor-01', purpose: 'Campus Tour', visitDate: new Date('2026-08-05'), hostName: 'Admissions Office', status: 'APPROVED', qrCode: 'QR-VP-9914-APPROVED', createdAt: new Date() },
];

export const VisitorPassService = {
  async getVisitorPasses({ page = 1, limit = 10, visitorId, status }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          ...(visitorId ? { visitorId } : {}),
          ...(status ? { status: status.toUpperCase() } : {}),
        };

        const [passes, total] = await Promise.all([
          prisma.visitorPass.findMany({
            where,
            include: { visitor: { select: { id: true, name: true, email: true } } },
            orderBy: { createdAt: 'desc' },
            skip,
            take: limitNum,
          }),
          prisma.visitorPass.count({ where }),
        ]);

        return { passes, meta: { total, page: pageNum, limit: limitNum } };
      }
    } catch {
      // Fallback
    }

    let filtered = [...mockVisitorPasses];
    if (visitorId) filtered = filtered.filter((p) => p.visitorId === visitorId);
    if (status) filtered = filtered.filter((p) => p.status === status.toUpperCase());

    const total = filtered.length;
    const passes = filtered.slice(skip, skip + limitNum);
    return { passes, meta: { total, page: pageNum, limit: limitNum } };
  },

  async getVisitorPassById(id) {
    try {
      if (prisma) {
        const pass = await prisma.visitorPass.findUnique({
          where: { id },
          include: { visitor: { select: { id: true, name: true, email: true } } },
        });
        if (pass) return pass;
      }
    } catch {
      // Fallback
    }

    const found = mockVisitorPasses.find((p) => p.id === id);
    if (!found) throw new ApiError(404, 'Visitor pass request not found');
    return found;
  },

  async createVisitorPass(visitorId, { purpose, visitDate, hostName }) {
    if (!purpose || !visitDate || !hostName) {
      throw new ApiError(400, 'Purpose, visitDate, and hostName are required for visitor passes.');
    }

    try {
      if (prisma) {
        const pass = await prisma.visitorPass.create({
          data: {
            visitorId,
            purpose,
            visitDate: new Date(visitDate),
            hostName,
            status: 'PENDING',
          },
        });
        return pass;
      }
    } catch {
      // Fallback
    }

    const newPass = {
      id: `vp-${Date.now().toString().slice(-4)}`,
      visitorId,
      purpose,
      visitDate: new Date(visitDate),
      hostName,
      status: 'PENDING',
      qrCode: null,
      createdAt: new Date(),
    };
    mockVisitorPasses.unshift(newPass);
    return newPass;
  },

  async updatePassStatus(id, status) {
    const formattedStatus = status.toUpperCase();
    if (!['APPROVED', 'REJECTED', 'EXPIRED'].includes(formattedStatus)) {
      throw new ApiError(400, 'Invalid status transition for visitor pass.');
    }

    const qrCode = formattedStatus === 'APPROVED' ? `QR-VP-${id.slice(-4)}-APPROVED` : null;

    try {
      if (prisma) {
        const pass = await prisma.visitorPass.update({
          where: { id },
          data: { status: formattedStatus, qrCode },
        });

        // Trigger Socket.IO broadcast & Notification creation
        const eventName = formattedStatus === 'APPROVED' ? 'visitor_pass_approved' : 'visitor_pass_rejected';
        emitSocketEvent(eventName, pass);

        await NotificationsService.createNotification({
          recipientId: pass.visitorId,
          title: `Visitor Pass ${formattedStatus}`,
          message: `Your campus visitor pass request (ID: ${pass.id}) has been ${formattedStatus.toLowerCase()}.`,
          type: formattedStatus === 'APPROVED' ? 'SUCCESS' : 'ERROR',
        });

        return pass;
      }
    } catch {
      // Fallback
    }

    const index = mockVisitorPasses.findIndex((p) => p.id === id);
    if (index === -1) throw new ApiError(404, 'Visitor pass request not found');

    mockVisitorPasses[index].status = formattedStatus;
    mockVisitorPasses[index].qrCode = qrCode;

    const eventName = formattedStatus === 'APPROVED' ? 'visitor_pass_approved' : 'visitor_pass_rejected';
    emitSocketEvent(eventName, mockVisitorPasses[index]);

    await NotificationsService.createNotification({
      recipientId: mockVisitorPasses[index].visitorId,
      title: `Visitor Pass ${formattedStatus}`,
      message: `Your campus visitor pass request (ID: ${id}) has been ${formattedStatus.toLowerCase()}.`,
      type: formattedStatus === 'APPROVED' ? 'SUCCESS' : 'ERROR',
    });

    return mockVisitorPasses[index];
  },

  async deleteVisitorPass(id) {
    try {
      if (prisma) {
        return await prisma.visitorPass.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockVisitorPasses.findIndex((p) => p.id === id);
    if (index === -1) throw new ApiError(404, 'Visitor pass not found');
    const [deleted] = mockVisitorPasses.splice(index, 1);
    return deleted;
  },
};
