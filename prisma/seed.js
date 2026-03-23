const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@movflix.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@movflix.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create categories
  const categories = [
    { name: 'Action', slug: 'action' },
    { name: 'Comedy', slug: 'comedy' },
    { name: 'Drama', slug: 'drama' },
    { name: 'Horror', slug: 'horror' },
    { name: 'Sci-Fi', slug: 'sci-fi' },
    { name: 'Thriller', slug: 'thriller' },
    { name: 'Romance', slug: 'romance' },
    { name: 'Animation', slug: 'animation' },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log('✅ Categories created');

  // Get category IDs
  const actionCat = await prisma.category.findUnique({ where: { slug: 'action' } });
  const sciFiCat = await prisma.category.findUnique({ where: { slug: 'sci-fi' } });
  const dramaCat = await prisma.category.findUnique({ where: { slug: 'drama' } });
  const thrillerCat = await prisma.category.findUnique({ where: { slug: 'thriller' } });
  const comedyCat = await prisma.category.findUnique({ where: { slug: 'comedy' } });
  const animationCat = await prisma.category.findUnique({ where: { slug: 'animation' } });
  const horrorCat = await prisma.category.findUnique({ where: { slug: 'horror' } });
  const romanceCat = await prisma.category.findUnique({ where: { slug: 'romance' } });

  // Create sample movies
  const movies = [
    {
      title: 'The Dark Knight',
      description: 'When the menace known as The Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911BTUgMe1nSvl.jpg',
      downloadLink: 'https://example.com/download/dark-knight',
      releaseDate: new Date('2008-07-18'),
      categoryId: actionCat.id,
    },
    {
      title: 'Inception',
      description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
      downloadLink: 'https://example.com/download/inception',
      releaseDate: new Date('2010-07-16'),
      categoryId: sciFiCat.id,
    },
    {
      title: 'Interstellar',
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      downloadLink: 'https://example.com/download/interstellar',
      releaseDate: new Date('2014-11-07'),
      categoryId: sciFiCat.id,
    },
    {
      title: 'The Shawshank Redemption',
      description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/9cjIGbzfgMsyMrMq7PqYvApuVDW.jpg',
      downloadLink: 'https://example.com/download/shawshank',
      releaseDate: new Date('1994-09-23'),
      categoryId: dramaCat.id,
    },
    {
      title: 'Pulp Fiction',
      description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
      downloadLink: 'https://example.com/download/pulp-fiction',
      releaseDate: new Date('1994-10-14'),
      categoryId: thrillerCat.id,
    },
    {
      title: 'The Grand Budapest Hotel',
      description: 'A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel\'s glorious years under an exceptional concierge.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
      downloadLink: 'https://example.com/download/grand-budapest',
      releaseDate: new Date('2014-03-28'),
      categoryId: comedyCat.id,
    },
    {
      title: 'Spider-Man: Into the Spider-Verse',
      description: 'Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
      downloadLink: 'https://example.com/download/spider-verse',
      releaseDate: new Date('2018-12-14'),
      categoryId: animationCat.id,
    },
    {
      title: 'Get Out',
      description: 'A young African-American visits his white girlfriend\'s parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.',
      posterUrl: 'https://image.tmdb.org/t/p/w500/qbaevIhmlKCAdqoUBQT5BP363Tt.jpg',
      downloadLink: 'https://example.com/download/get-out',
      releaseDate: new Date('2017-02-24'),
      categoryId: horrorCat.id,
    },
  ];

  for (const movie of movies) {
    const existing = await prisma.movie.findFirst({ where: { title: movie.title } });
    if (!existing) {
      await prisma.movie.create({ data: movie });
    }
  }
  console.log('✅ Sample movies created');

  console.log('🎉 Seeding complete!');
  console.log('📧 Admin login: admin@movflix.com / admin123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
