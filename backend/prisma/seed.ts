import { PrismaClient } from '@prisma/client';
import { runSeed } from '../src/prisma/seed-data';

const prisma = new PrismaClient();

runSeed(prisma)
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
