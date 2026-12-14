const prisma = require("../prisma");
const { getPaging, buildMeta } = require("../utils/paging");

async function getAuthors(req, res, next) {
  try {
    const { page, limit, skip } = getPaging(req.query);
    const where = {};
    if (req.query.q) {
      where.name = { contains: req.query.q, mode: "insensitive" };
    }

    const [authors, total] = await Promise.all([
      prisma.author.findMany({ where, orderBy: { id: "asc" }, skip, take: limit }),
      prisma.author.count({ where })
    ]);

    res.json({ data: authors, meta: buildMeta({ page, limit, total }) });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAuthors };