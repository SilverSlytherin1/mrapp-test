import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

beforeAll(async () => {
  // Connect to test database
  await prisma.$connect();
});

afterAll(async () => {
  // Clean up and disconnect
  await prisma.$disconnect();
});

// Clean up database after each test
afterEach(async () => {
  // Delete in order due to foreign key constraints
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
});

export { prisma };