import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

export const VisitorsService = {
  async getVisitors({ page = 1, limit = 10, search = '' }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          role: 'VISITOR',
          isActive: true,
          ...(search ? { name: { contains: search, mode: 'insensitive' } } : {}),
        };

        const [visitors, total] = await Promise.all([
          prisma.user.findMany({
            where,
            select: {
              id: true,
              name: true,
              email: true,
              visitorProfile: true,
            },
            skip,
            take: limitNum,
          }),
          prisma.user.count({ where }),
        ]);

        return { visitors, meta: { total, page: pageNum, limit: limitNum } };
      }
    } catch {
      // Fallback
    }

    return {
      visitors: [
        {
          id: 'usr-visitor-01',
          name: 'Mark Vance',
          email: 'mark.vance@external.org',
          visitorProfile: { organization: 'TechCorp Ltd', purpose: 'Campus Research Partnership', idProofType: 'National Passport' },
        },
      ],
      meta: { total: 1, page: 1, limit: 10 },
    };
  },

  async getVisitorById(id) {
    try {
      if (prisma) {
        const visitor = await prisma.user.findFirst({
          where: { id, role: 'VISITOR' },
          select: { id: true, name: true, email: true, visitorProfile: true },
        });
        if (visitor) return visitor;
      }
    } catch {
      // Fallback
    }

    return {
      id,
      name: 'Mark Vance',
      email: 'mark.vance@external.org',
      visitorProfile: { organization: 'TechCorp Ltd', purpose: 'Campus Research Partnership', idProofType: 'National Passport' },
    };
  },

  async updateVisitorProfile(userId, { organization, purpose, idProofType }) {
    try {
      if (prisma) {
        return await prisma.visitorProfile.upsert({
          where: { userId },
          update: {
            ...(organization ? { organization } : {}),
            ...(purpose ? { purpose } : {}),
            ...(idProofType ? { idProofType } : {}),
          },
          create: {
            userId,
            organization: organization || 'External Guest',
            purpose: purpose || 'Campus Visit',
            idProofType: idProofType || 'National ID',
          },
        });
      }
    } catch {
      // Fallback
    }

    return { userId, organization, purpose, idProofType };
  },
};
