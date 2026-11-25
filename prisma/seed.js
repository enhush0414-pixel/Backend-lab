require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.review.deleteMany();
  await prisma.movie.deleteMany();
  await prisma.director.deleteMany();
  await prisma.genre.deleteMany();

  const genreNames = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Animation'];
  const genres = [];
  for (const name of genreNames) genres.push(await prisma.genre.create({ data: { name } }));
  const directorNames = ['Christopher Nolan', 'Greta Gerwig', 'Denis Villeneuve', 'Hayao Miyazaki', 'Steven Spielberg', 'Bong Joon-ho'];
  const directors = [];
  for (let i = 0; i < directorNames.length; i++) directors.push(await prisma.director.create({ data: { name: directorNames[i], birthYear: [1970, 1983, 1967, 1941, 1946, 1969][i] } }));

  const titles = [
    ['Inception', 2010, 148, 0, 0], ['The Dark Knight', 2008, 152, 0, 0], ['Interstellar', 2014, 169, 3, 0],
    ['Dunkirk', 2017, 106, 0, 0], ['Tenet', 2020, 150, 3, 0], ['Barbie', 2023, 114, 1, 1],
    ['Little Women', 2019, 135, 2, 1], ['Arrival', 2016, 116, 3, 2], ['Dune', 2021, 155, 3, 2],
    ['Blade Runner 2049', 2017, 164, 3, 2], ['Spirited Away', 2001, 125, 4, 3], ['My Neighbor Totoro', 1988, 86, 4, 3],
    ['The Boy and the Heron', 2023, 124, 4, 3], ['Jurassic Park', 1993, 127, 0, 4], ['E.T.', 1982, 115, 3, 4],
    ['Jaws', 1975, 124, 0, 4], ['Parasite', 2019, 132, 2, 5], ['Memories of Murder', 2003, 132, 2, 5],
    ['The Host', 2006, 120, 3, 5], ['Snowpiercer', 2013, 126, 3, 5], ['The Grand Budapest Hotel', 2014, 99, 1, null],
    ['A Quiet Place', 2018, 90, 0, null], ['Coco', 2017, 105, 4, null], ['The Truman Show', 1998, 103, 2, 0], ['Oppenheimer', 2023, 180, 2, 0]
  ];
  const movies = [];
  for (let i = 0; i < titles.length; i++) {
    const [title, year, durationMin, genreIndex, directorIndex] = titles[i];
    movies.push(await prisma.movie.create({ data: {
      title, year, durationMin, genreId: genres[genreIndex].id,
      directorId: directorIndex === null ? null : directors[directorIndex].id,
      description: `${title} киноны тухай товч тайлбар.`, isShowing: i % 4 === 0
    } }));
  }
  for (let i = 0; i < 60; i++) {
    const movie = movies[i % movies.length];
    await prisma.review.create({ data: {
      movieId: movie.id, authorName: `Viewer ${i + 1}`,
      rating: (i % 5) + 1, comment: `Энэ киноны талаарх ${i + 1}-р сэтгэгдэл.`
    } });
  }
  console.log('Seed амжилттай: 5 genre, 6 director, 25 movie, 60 review.');
}
main().catch((e) => { console.error(e); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
