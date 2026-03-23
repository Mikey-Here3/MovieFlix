const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    const movies = await prisma.movie.findMany({ take: 1 });
    console.log('Successfully connected to database. Found', movies.length, 'movies.');
  } catch (e) {
    console.error('Database connection failed:', e.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
