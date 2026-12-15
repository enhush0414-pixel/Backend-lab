const prisma = require("../prisma");
const getBooks = async (req, res) => {
  const { page, limit, sort, order, q, authorId } = req.valid.query;

  const where = {};
  if (q) where.title = { contains: q };
  if (authorId) where.authorId = authorId;

  const [data, total] = await Promise.all([
    prisma.book.findMany({
      where,
      orderBy: { [sort]: order },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.book.count({ where }),
  ]);

  res.json({
    data,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
};

const getBook = async (req, res) => {
  const id = req.valid.params.id;
  const book = await prisma.book.findUnique({ where: { id } });
  if (!book) return res.status(404).json({ message: "Ном олдсонгүй" });
  res.json(book);
};

const createBook = async (req, res) => {
  const book = await prisma.book.create({
    data: req.valid.body,
  });
  res.status(201).json(book);
};

const updateBook = async (req, res) => {
  const id = req.valid.params.id;
  try {
    const book = await prisma.book.update({
      where: { id },
      data: req.valid.body,
    });
    res.json(book);
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Ном олдсонгүй" });
    }
    res.status(500).json({ message: "Серверийн алдаа" });
  }
};

const deleteBook = async (req, res) => {
  const id = req.valid.params.id;
  try {
    await prisma.book.delete({ where: { id } });
    res.status(204).send();
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ message: "Ном олдсонгүй" });
    }
    res.status(500).json({ message: "Серверийн алдаа" });
  }
};

module.exports = { getBooks, getBook, createBook, updateBook, deleteBook };