import bcrypt from 'bcryptjs';
import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

// In-memory fallback dataset for users
const mockUsersStore = [
  { id: 'usr-admin-01', name: 'Dr. Sarah Jenkins', email: 'admin@bifrost.edu', role: 'ADMIN', department: 'Campus HQ', isActive: true, createdAt: new Date() },
  { id: 'usr-student-01', name: 'Alex Rivera', email: 'alex.rivera@bifrost.edu', role: 'STUDENT', department: 'Computer Science', isActive: true, createdAt: new Date() },
  { id: 'usr-faculty-01', name: 'Prof. Robert Langdon', email: 'robert.langdon@bifrost.edu', role: 'FACULTY', department: 'Computer Science', isActive: true, createdAt: new Date() },
  { id: 'usr-visitor-01', name: 'Mark Vance', email: 'mark.vance@external.org', role: 'VISITOR', department: 'External', isActive: true, createdAt: new Date() },
];

export const UsersService = {
  async getUsers({ page = 1, limit = 10, search = '', role, department, sortBy = 'createdAt', order = 'desc' }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          isActive: true,
          ...(role ? { role: role.toUpperCase() } : {}),
          ...(department ? { department: { contains: department, mode: 'insensitive' } } : {}),
          ...(search
            ? {
                OR: [
                  { name: { contains: search, mode: 'insensitive' } },
                  { email: { contains: search, mode: 'insensitive' } },
                ],
              }
            : {}),
        };

        const [users, total] = await Promise.all([
          prisma.user.findMany({
            where,
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
              department: true,
              avatar: true,
              phone: true,
              isActive: true,
              emailVerified: true,
              lastLogin: true,
              studentProfile: true,
              facultyProfile: true,
              visitorProfile: true,
              createdAt: true,
            },
            orderBy: { [sortBy]: order.toLowerCase() === 'asc' ? 'asc' : 'desc' },
            skip,
            take: limitNum,
          }),
          prisma.user.count({ where }),
        ]);

        return {
          users,
          meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
        };
      }
    } catch {
      // Fallback
    }

    let filtered = mockUsersStore.filter((u) => u.isActive);
    if (role) filtered = filtered.filter((u) => u.role === role.toUpperCase());
    if (department) filtered = filtered.filter((u) => u.department.toLowerCase().includes(department.toLowerCase()));
    if (search) filtered = filtered.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

    const total = filtered.length;
    const users = filtered.slice(skip, skip + limitNum);

    return {
      users,
      meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 },
    };
  },

  async getUserById(id) {
    try {
      if (prisma) {
        const user = await prisma.user.findUnique({
          where: { id },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            department: true,
            avatar: true,
            phone: true,
            isActive: true,
            emailVerified: true,
            lastLogin: true,
            studentProfile: true,
            facultyProfile: true,
            visitorProfile: true,
            createdAt: true,
          },
        });
        if (user) return user;
      }
    } catch {
      // Fallback
    }

    const mock = mockUsersStore.find((u) => u.id === id);
    if (!mock) throw new ApiError(404, 'User not found');
    return mock;
  },

  async createUser({ name, email, password, role = 'STUDENT', department, phone }) {
    const formattedEmail = email.toLowerCase().trim();
    const formattedRole = role.toUpperCase();

    try {
      if (prisma) {
        const existing = await prisma.user.findUnique({ where: { email: formattedEmail } });
        if (existing) throw new ApiError(400, 'User with this email already exists');

        const hashedPassword = await bcrypt.hash(password, 12);

        return await prisma.user.create({
          data: {
            name,
            email: formattedEmail,
            password: hashedPassword,
            role: formattedRole,
            department,
            phone,
          },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            department: true,
            isActive: true,
            createdAt: true,
          },
        });
      }
    } catch (err) {
      if (err instanceof ApiError) throw err;
    }

    const existingMock = mockUsersStore.find((u) => u.email === formattedEmail);
    if (existingMock) throw new ApiError(400, 'User with this email already exists');

    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email: formattedEmail,
      role: formattedRole,
      department: department || 'General',
      phone,
      isActive: true,
      createdAt: new Date(),
    };
    mockUsersStore.push(newUser);
    return newUser;
  },

  async updateUser(id, updateData) {
    const { name, department, phone, avatar, role } = updateData;

    try {
      if (prisma) {
        return await prisma.user.update({
          where: { id },
          data: {
            ...(name ? { name } : {}),
            ...(department ? { department } : {}),
            ...(phone ? { phone } : {}),
            ...(avatar ? { avatar } : {}),
            ...(role ? { role: role.toUpperCase() } : {}),
          },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            department: true,
            avatar: true,
            phone: true,
            isActive: true,
            updatedAt: true,
          },
        });
      }
    } catch {
      // Fallback
    }

    const index = mockUsersStore.findIndex((u) => u.id === id);
    if (index === -1) throw new ApiError(404, 'User not found');

    const updated = {
      ...mockUsersStore[index],
      ...(name ? { name } : {}),
      ...(department ? { department } : {}),
      ...(phone ? { phone } : {}),
    };
    mockUsersStore[index] = updated;
    return updated;
  },

  async deleteUser(id, currentUserId) {
    if (id === currentUserId) {
      throw new ApiError(400, 'Security Restriction: You cannot delete your own admin user account.');
    }

    try {
      if (prisma) {
        return await prisma.user.update({
          where: { id },
          data: { isActive: false },
        });
      }
    } catch {
      // Fallback
    }

    const index = mockUsersStore.findIndex((u) => u.id === id);
    if (index === -1) throw new ApiError(404, 'User not found');
    mockUsersStore[index].isActive = false;
    return mockUsersStore[index];
  },
};
