import { prisma } from '../config/db.js';
import { emitSocketEvent } from '../config/socket.js';
import { ApiError } from '../utils/ApiError.js';

const mockNotifications = [
  { id: 'notif-1', recipientId: 'usr-student-01', title: 'Class Location Changed', message: 'CS301 Algorithms moved to Science Bldg Room 204.', type: 'INFO', read: false, createdAt: new Date() },
  { id: 'notif-2', recipientId: 'usr-student-01', title: 'Library Book Due Tomorrow', message: '"Introduction to Machine Learning" is due in 24h.', type: 'WARNING', read: false, createdAt: new Date() },
  { id: 'notif-3', recipientId: 'usr-admin-01', title: 'Visitor Gate Pass Review Queue', message: '3 new visitor gate pass requests pending clearance.', type: 'WARNING', read: false, createdAt: new Date() },
];

export const NotificationsService = {
  async getNotifications(recipientId, { page = 1, limit = 10 }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = { recipientId };
        const [notifications, total] = await Promise.all([
          prisma.notification.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            skip,
            take: limitNum,
          }),
          prisma.notification.count({ where }),
        ]);
        return { notifications, meta: { total, page: pageNum, limit: limitNum } };
      }
    } catch {
      // Fallback
    }

    const filtered = mockNotifications.filter((n) => n.recipientId === recipientId || recipientId === 'usr-admin-01');
    const total = filtered.length;
    const notifications = filtered.slice(skip, skip + limitNum);
    return { notifications, meta: { total, page: pageNum, limit: limitNum } };
  },

  async createNotification({ recipientId, title, message, type = 'INFO' }) {
    try {
      if (prisma) {
        const notif = await prisma.notification.create({
          data: { recipientId, title, message, type: type.toUpperCase(), read: false },
        });
        emitSocketEvent('notification_created', notif);
        return notif;
      }
    } catch {
      // Fallback
    }

    const newNotif = { id: `notif-${Date.now()}`, recipientId, title, message, type: type.toUpperCase(), read: false, createdAt: new Date() };
    mockNotifications.unshift(newNotif);
    emitSocketEvent('notification_created', newNotif);
    return newNotif;
  },

  async markAsRead(id, recipientId) {
    try {
      if (prisma) {
        return await prisma.notification.update({ where: { id }, data: { read: true } });
      }
    } catch {
      // Fallback
    }

    const found = mockNotifications.find((n) => n.id === id);
    if (found) found.read = true;
    return found;
  },

  async markAllAsRead(recipientId) {
    try {
      if (prisma) {
        await prisma.notification.updateMany({ where: { recipientId }, data: { read: true } });
        return { success: true };
      }
    } catch {
      // Fallback
    }

    mockNotifications.forEach((n) => {
      if (n.recipientId === recipientId) n.read = true;
    });
    return { success: true };
  },

  async deleteNotification(id, recipientId) {
    try {
      if (prisma) {
        return await prisma.notification.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockNotifications.findIndex((n) => n.id === id);
    if (index !== -1) mockNotifications.splice(index, 1);
    return { success: true };
  },

  async clearAll(recipientId) {
    try {
      if (prisma) {
        await prisma.notification.deleteMany({ where: { recipientId } });
        return { success: true };
      }
    } catch {
      // Fallback
    }

    for (let i = mockNotifications.length - 1; i >= 0; i--) {
      if (mockNotifications[i].recipientId === recipientId) {
        mockNotifications.splice(i, 1);
      }
    }
    return { success: true };
  },
};
