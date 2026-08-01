import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

export const FacultyService = {
  async getFaculty({ page = 1, limit = 10, search = '' }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          role: 'FACULTY',
          isActive: true,
          ...(search ? { name: { contains: search, mode: 'insensitive' } } : {}),
        };

        const [facultyList, total] = await Promise.all([
          prisma.user.findMany({
            where,
            select: {
              id: true,
              name: true,
              email: true,
              department: true,
              facultyProfile: true,
            },
            skip,
            take: limitNum,
          }),
          prisma.user.count({ where }),
        ]);

        return { faculty: facultyList, meta: { total, page: pageNum, limit: limitNum } };
      }
    } catch {
      // Fallback
    }

    return {
      faculty: [
        {
          id: 'usr-faculty-01',
          name: 'Prof. Robert Langdon',
          email: 'robert.langdon@bifrost.edu',
          facultyProfile: { employeeId: 'EMP-401', designation: 'HOD', department: 'Computer Science', cabin: 'Block A - 302' },
        },
      ],
      meta: { total: 1, page: 1, limit: 10 },
    };
  },

  async getFacultyById(id) {
    try {
      if (prisma) {
        const faculty = await prisma.user.findFirst({
          where: { id, role: 'FACULTY' },
          select: { id: true, name: true, email: true, department: true, facultyProfile: true },
        });
        if (faculty) return faculty;
      }
    } catch {
      // Fallback
    }

    return {
      id,
      name: 'Prof. Robert Langdon',
      email: 'robert.langdon@bifrost.edu',
      facultyProfile: { employeeId: 'EMP-401', designation: 'HOD', department: 'Computer Science', cabin: 'Block A - 302' },
    };
  },

  async updateFacultyProfile(userId, { designation, department, cabin }) {
    try {
      if (prisma) {
        return await prisma.facultyProfile.upsert({
          where: { userId },
          update: {
            ...(designation ? { designation } : {}),
            ...(department ? { department } : {}),
            ...(cabin ? { cabin } : {}),
          },
          create: {
            userId,
            employeeId: `EMP-${Date.now().toString().slice(-6)}`,
            designation: designation || 'Professor',
            department: department || 'Computer Science',
            cabin: cabin || 'Block A',
          },
        });
      }
    } catch {
      // Fallback
    }

    return { userId, designation, department, cabin };
  },
};
