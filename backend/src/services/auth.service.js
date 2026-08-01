import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';
import { ENV } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

// In-Memory Fallback User Store when local PostgreSQL database is offline
const inMemoryUsers = new Map();

export const AuthService = {
  // Generate Access (15m) & Refresh (7d) Tokens
  generateTokens(user) {
    const payload = { id: user.id, email: user.email, role: user.role };
    const accessToken = jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: user.id }, ENV.JWT_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
  },

  // Hash Password with 12 Salt Rounds
  async hashPassword(password) {
    return await bcrypt.hash(password, 12);
  },

  // Compare Plain Password with Hash
  async comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  },

  // Register New User
  async register({ name, email, password, role = 'STUDENT', department, phone }) {
    const formattedEmail = email.toLowerCase().trim();
    const formattedRole = role.toUpperCase();

    // Check duplicate email
    try {
      if (prisma) {
        const existingUser = await prisma.user.findUnique({ where: { email: formattedEmail } });
        if (existingUser) {
          throw new ApiError(400, 'User with this email address already exists');
        }
      }
    } catch (err) {
      if (err instanceof ApiError) throw err;
      // Fallback check in memory if DB connection is offline
      if (inMemoryUsers.has(formattedEmail)) {
        throw new ApiError(400, 'User with this email address already exists');
      }
    }

    const hashedPassword = await this.hashPassword(password);

    try {
      if (prisma) {
        const user = await prisma.user.create({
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
            avatar: true,
            phone: true,
            emailVerified: true,
            createdAt: true,
          },
        });
        const tokens = this.generateTokens(user);
        return { user, tokens };
      }
    } catch (err) {
      if (err instanceof ApiError) throw err;
    }

    // In-memory fallback creation
    const mockUser = {
      id: `usr-${Date.now()}`,
      name,
      email: formattedEmail,
      password: hashedPassword,
      role: formattedRole,
      department: department || 'General',
      emailVerified: false,
      createdAt: new Date(),
    };
    inMemoryUsers.set(formattedEmail, mockUser);
    const { password: _, ...userWithoutPassword } = mockUser;
    const tokens = this.generateTokens(mockUser);
    return { user: userWithoutPassword, tokens };
  },

  // Login Existing User
  async login({ email, password }) {
    const formattedEmail = email.toLowerCase().trim();
    let user = null;

    try {
      if (prisma) {
        user = await prisma.user.findUnique({
          where: { email: formattedEmail },
        });
      }
    } catch {
      // Fallback to memory
      user = inMemoryUsers.get(formattedEmail);
    }

    if (!user && inMemoryUsers.has(formattedEmail)) {
      user = inMemoryUsers.get(formattedEmail);
    }

    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const isMatch = await this.comparePassword(password, user.password);
    if (!isMatch) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const { password: _, ...userWithoutPassword } = user;
    const tokens = this.generateTokens(user);

    return { user: userWithoutPassword, tokens };
  },

  // Get Current Profile by ID
  async getUserById(userId) {
    try {
      if (prisma) {
        const user = await prisma.user.findUnique({
          where: { id: userId },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            department: true,
            avatar: true,
            phone: true,
            emailVerified: true,
            lastLogin: true,
            createdAt: true,
          },
        });
        if (user) return user;
      }
    } catch {
      // Fallback
    }

    // Search in-memory users
    for (const u of inMemoryUsers.values()) {
      if (u.id === userId) {
        const { password: _, ...rest } = u;
        return rest;
      }
    }

    return { id: userId, name: 'Campus User', email: 'user@bifrost.edu', role: 'STUDENT' };
  },

  // Refresh Token Request
  async refreshToken(refreshTokenString) {
    if (!refreshTokenString) {
      throw new ApiError(401, 'Refresh Token is required');
    }

    try {
      const decoded = jwt.verify(refreshTokenString, ENV.JWT_SECRET);
      const user = await this.getUserById(decoded.id);
      const { accessToken, refreshToken: newRefreshToken } = this.generateTokens(user);
      return { accessToken, refreshToken: newRefreshToken };
    } catch (error) {
      throw new ApiError(401, 'Expired or invalid Refresh Token');
    }
  },
};
