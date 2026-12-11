const prisma = require("../prisma");

function toInt(value, name) {
  const number = Number(value);
  if (!Number.isInteger(number)) {
    throw { status: 400, message: `${name} бүхэл тоо байх ёстой` };
  }
  return number;
}

function buildWhere(query) {
  const where = {};

  if (query.authorId) {
    where.authorId = toInt(query.authorId, "authorId");
  }
  if (query.available) {
    where.isAvailable = query.available === "true";
  }
  if (query.q) {
    where.title = { contains: query.q, mode: "insensitive" };
  }
  if (query.author) {
    where.author = { name: { contains: query.author, mode: "insensitive" } };
  }

  const price = {};
  if (query.minPrice) price.gte = toInt(query.minPrice, "minPrice");
  if (query.maxPrice) price.lte = toInt(query.maxPrice, "maxPrice");
  if (Object.keys(price).length > 0) {
    where.price = price;
  }

  if (query.ids) {
    const ids = query.ids.split(",").map((id) => toInt(id, "ids"));
    where.id = { in: ids };
  }

  return where;
}

function buildOrderBy(query) {
  const allowed = ["title", "price", "createdAt"];
  let sort = query.sort || "";
  let order = query.order === "desc" ? "desc" : "asc";

  if (sort.startsWith("-")) {
    sort = sort.slice(1);
    order = "desc";
  }

  if (!allowed.includes(sort)) {
    return { createdAt: "desc" };
  }

  return { [sort]: order };
}

async function getBooks(req, res, next) {
  try {
    const books = await prisma.book.findMany({
      where: buildWhere(req.query),
      orderBy: buildOrderBy(req.query),
      include: { author: true }
    });
    res.json(books);
  } catch (error) {
    next(error);
  }
}

module.exports = { getBooks, buildWhere, buildOrderBy };
