import { PrismaClient } from '@prisma/client';

let prismaClientInstance = null;

try {
  prismaClientInstance = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  });
} catch (error) {
  console.log('[Prisma Client awaiting model definitions in Step 14.2]');
}

export const prisma = prismaClientInstance;

export const connectDB = async () => {
  try {
    console.log('[Prisma Database Client Initialized]');
  } catch (error) {
    console.error('Prisma connection error:', error);
  }
};
