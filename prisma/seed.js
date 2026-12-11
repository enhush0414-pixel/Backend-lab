const prisma = require("../prisma");

async function main() {
  await prisma.$executeRawUnsafe('TRUNCATE TABLE "Book", "Author" RESTART IDENTITY CASCADE');

  const bat = await prisma.author.create({ data: { name: "Бат" } });
  const saraa = await prisma.author.create({ data: { name: "Сараа" } });
  const bold = await prisma.author.create({ data: { name: "Болд" } });

  await prisma.book.createMany({ data: [
    { title: "Node.js Basics", price: 45000, authorId: bat.id },
    { title: "Prisma Guide",   price: 65000, authorId: bat.id },
    { title: "SQL for Kids",   price: 32000, authorId: saraa.id }
  ]});

  await prisma.book.createMany({ data: [
    { title: "Node.js Testing",  price: 58000, authorId: bat.id },
    { title: "REST API Design",  price: 39000, authorId: saraa.id, isAvailable: false },
    { title: "SQL Joins",        price: 27000, authorId: saraa.id },
    { title: "Express Security", price: 66000, authorId: bold.id },
    { title: "Prisma Relations", price: 48000, authorId: bold.id },
    { title: "Node Streams",     price: 72000, authorId: bold.id, isAvailable: false }
  ]});

  console.log("Seed: 3 зохиолч, 9 ном");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
