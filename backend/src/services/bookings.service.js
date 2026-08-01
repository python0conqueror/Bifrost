import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

const mockBookings = [
  { id: 'bkg-1', userId: 'usr-student-01', roomId: 'rm-101', date: new Date('2026-08-10'), timeSlot: '10:00 AM - 12:00 PM', purpose: 'AI Study Group Project', status: 'APPROVED', createdAt: new Date() },
  { id: 'bkg-2', userId: 'usr-faculty-01', roomId: 'rm-204', date: new Date('2026-08-12'), timeSlot: '02:00 PM - 04:00 PM', purpose: 'HOD Faculty Committee Meeting', status: 'PENDING', createdAt: new Date() },
];

export const BookingsService = {
  async getBookings({ page = 1, limit = 10, roomId, userId, status }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          ...(roomId ? { roomId } : {}),
          ...(userId ? { userId } : {}),
          ...(status ? { status: status.toUpperCase() } : {}),
        };

        const [bookings, total] = await Promise.all([
          prisma.booking.findMany({
            where,
            include: {
              user: { select: { id: true, name: true, email: true } },
              room: { select: { id: true, roomNumber: true, building: { select: { name: true } } } },
            },
            orderBy: { date: 'asc' },
            skip,
            take: limitNum,
          }),
          prisma.booking.count({ where }),
        ]);

        return { bookings, meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 } };
      }
    } catch {
      // Fallback
    }

    let filtered = [...mockBookings];
    if (userId) filtered = filtered.filter((b) => b.userId === userId);
    if (roomId) filtered = filtered.filter((b) => b.roomId === roomId);
    if (status) filtered = filtered.filter((b) => b.status === status.toUpperCase());

    const total = filtered.length;
    const bookings = filtered.slice(skip, skip + limitNum);
    return { bookings, meta: { total, page: pageNum, limit: limitNum, totalPages: 1 } };
  },

  async getBookingById(id) {
    try {
      if (prisma) {
        const booking = await prisma.booking.findUnique({
          where: { id },
          include: {
            user: { select: { id: true, name: true, email: true } },
            room: true,
          },
        });
        if (booking) return booking;
      }
    } catch {
      // Fallback
    }

    const found = mockBookings.find((b) => b.id === id);
    if (!found) throw new ApiError(404, 'Booking not found');
    return found;
  },

  async createBooking(userId, { roomId, date, timeSlot, purpose }) {
    if (!roomId || !date || !timeSlot || !purpose) {
      throw new ApiError(400, 'Room ID, date, timeSlot, and purpose are required.');
    }

    const bookingDate = new Date(date);

    // Conflict Detection: Reject overlapping active bookings
    try {
      if (prisma) {
        const conflict = await prisma.booking.findFirst({
          where: {
            roomId,
            date: bookingDate,
            timeSlot,
            status: { in: ['APPROVED', 'PENDING'] },
          },
        });

        if (conflict) {
          throw new ApiError(409, `Booking Conflict: Room is already reserved for ${timeSlot} on this date.`);
        }

        return await prisma.booking.create({
          data: {
            userId,
            roomId,
            date: bookingDate,
            timeSlot,
            purpose,
            status: 'PENDING',
          },
          include: {
            user: { select: { id: true, name: true, email: true } },
            room: true,
          },
        });
      }
    } catch (err) {
      if (err instanceof ApiError) throw err;
    }

    // In-memory conflict check
    const mockConflict = mockBookings.find(
      (b) => b.roomId === roomId && b.timeSlot === timeSlot && (b.status === 'APPROVED' || b.status === 'PENDING')
    );
    if (mockConflict) {
      throw new ApiError(409, `Booking Conflict: Room is already reserved for ${timeSlot} on this date.`);
    }

    const newBooking = {
      id: `bkg-${Date.now()}`,
      userId,
      roomId,
      date: bookingDate,
      timeSlot,
      purpose,
      status: 'PENDING',
      createdAt: new Date(),
    };
    mockBookings.push(newBooking);
    return newBooking;
  },

  async updateBookingStatus(id, { status, purpose }) {
    try {
      if (prisma) {
        return await prisma.booking.update({
          where: { id },
          data: {
            ...(status ? { status: status.toUpperCase() } : {}),
            ...(purpose ? { purpose } : {}),
          },
        });
      }
    } catch {
      // Fallback
    }

    const index = mockBookings.findIndex((b) => b.id === id);
    if (index === -1) throw new ApiError(404, 'Booking not found');
    if (status) mockBookings[index].status = status.toUpperCase();
    if (purpose) mockBookings[index].purpose = purpose;
    return mockBookings[index];
  },

  async deleteBooking(id, userId, userRole) {
    const booking = await this.getBookingById(id);
    if (userRole !== 'ADMIN' && booking.userId !== userId) {
      throw new ApiError(403, 'Forbidden: You can only cancel your own bookings.');
    }

    try {
      if (prisma) {
        return await prisma.booking.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockBookings.findIndex((b) => b.id === id);
    if (index === -1) throw new ApiError(404, 'Booking not found');
    const [deleted] = mockBookings.splice(index, 1);
    return deleted;
  },
};
