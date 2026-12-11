const prisma = require("../prisma");

async function getAuthors(req, res, next) {
  try {
    const where = {};
    if (req.query.q) {
      where.name = { contains: req.query.q, mode: "insensitive" };
    }
    const authors = await prisma.author.findMany({ where });
    res.json(authors);
  } catch (error) {
    next(error);
  }
}

module.exports = { getAuthors };
