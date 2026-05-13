import { PrismaClient } from '@prisma/client';
try {
  const prisma = new (PrismaClient as any)({});
  console.log('PrismaClient instantiated successfully');
} catch (e) {
  console.error('Failed to instantiate PrismaClient:', e);
}
