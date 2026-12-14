const prisma = require('../db');
const asyncHandler = require('../utils/asyncHandler');
const { parseId, pagination, pageResult } = require('../utils/helpers');

const configs = {
  genres: { model: 'genre', include: { _count: { select: { movies: true } } } },
  directors: { model: 'director', include: { _count: { select: { movies: true } } } }
};

function list(resource) {
  return asyncHandler(async (req, res) => {
    const { page, limit, skip } = pagination(req.query);
    const model = prisma[configs[resource].model];
    const [data, total] = await Promise.all([
      model.findMany({ skip, take: limit, orderBy: { id: 'asc' }, include: configs[resource].include }),
      model.count()
    ]);
    res.json(pageResult(data, total, page, limit));
  });
}
function getOne(resource) {
  return asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const item = await prisma[configs[resource].model].findUnique({ where: { id }, include: configs[resource].include });
    if (!item) return res.status(404).json({ message: 'Өгөгдөл олдсонгүй' });
    res.json(item);
  });
}
function create(resource) {
  return asyncHandler(async (req, res) => {
    const item = await prisma[configs[resource].model].create({ data: req.body });
    res.status(201).json(item);
  });
}
function update(resource) {
  return asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const item = await prisma[configs[resource].model].update({ where: { id }, data: req.body });
    res.json(item);
  });
}
function remove(resource) {
  return asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    if (resource === 'genres') {
      const count = await prisma.movie.count({ where: { genreId: id } });
      if (count > 0) return res.status(409).json({ message: 'Энэ төрөлд кино бүртгэлтэй тул устгах боломжгүй' });
    }
    await prisma[configs[resource].model].delete({ where: { id } });
    res.status(204).send();
  });
}

module.exports = { list, getOne, create, update, remove };
