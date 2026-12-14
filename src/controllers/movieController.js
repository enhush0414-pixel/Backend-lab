const prisma = require('../db');
const asyncHandler = require('../utils/asyncHandler');
const { parseId, pagination, pageResult } = require('../utils/helpers');

function parseBoolean(value, field) {
  if (value !== 'true' && value !== 'false') throw Object.assign(new Error(`${field} нь true эсвэл false байна`), { status: 400, field });
  return value === 'true';
}
function optionalNumber(query, key) {
  if (query[key] === undefined) return undefined;
  const value = Number(query[key]);
  if (!Number.isInteger(value)) throw Object.assign(new Error(`${key} нь бүхэл тоо байх ёстой`), { status: 400, field: key });
  return value;
}

const listMovies = asyncHandler(async (req, res) => {
  const { page, limit, skip } = pagination(req.query);
  const q = req.query.q;
  const genreId = optionalNumber(req.query, 'genreId');
  const directorId = optionalNumber(req.query, 'directorId');
  const minYear = optionalNumber(req.query, 'minYear');
  const maxYear = optionalNumber(req.query, 'maxYear');
  if (genreId !== undefined && genreId < 1) throw Object.assign(new Error('genreId эерэг тоо байна'), { status: 400, field: 'genreId' });
  if (directorId !== undefined && directorId < 1) throw Object.assign(new Error('directorId эерэг тоо байна'), { status: 400, field: 'directorId' });
  if (minYear !== undefined && minYear < 1900) throw Object.assign(new Error('minYear 1900-аас багагүй байна'), { status: 400, field: 'minYear' });
  if (maxYear !== undefined && maxYear < 1900) throw Object.assign(new Error('maxYear 1900-аас багагүй байна'), { status: 400, field: 'maxYear' });
  if (minYear !== undefined && maxYear !== undefined && minYear > maxYear) throw Object.assign(new Error('minYear maxYear-ээс их байж болохгүй'), { status: 400, field: 'minYear' });
  const hasDirector = req.query.hasDirector === undefined ? undefined : parseBoolean(req.query.hasDirector, 'hasDirector');
  const isShowing = req.query.isShowing === undefined ? undefined : parseBoolean(req.query.isShowing, 'isShowing');
  const sort = req.query.sort || 'createdAt';
  const order = req.query.order || 'desc';
  if (!['title', 'year', 'durationMin', 'createdAt'].includes(sort)) throw Object.assign(new Error('sort утга буруу байна'), { status: 400, field: 'sort' });
  if (!['asc', 'desc'].includes(order)) throw Object.assign(new Error('order нь asc эсвэл desc байна'), { status: 400, field: 'order' });
  if (q !== undefined && typeof q !== 'string') throw Object.assign(new Error('q текст байх ёстой'), { status: 400, field: 'q' });
  const where = {
    ...(q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { description: { contains: q, mode: 'insensitive' } }] } : {}),
    ...(genreId !== undefined ? { genreId } : {}),
    ...(directorId !== undefined ? { directorId } : {}),
    ...(hasDirector === true ? { AND: [{ directorId: { not: null } }] } : hasDirector === false ? { AND: [{ directorId: null }] } : {}),
    ...(isShowing !== undefined ? { isShowing } : {}),
    ...(minYear !== undefined || maxYear !== undefined ? { year: { ...(minYear !== undefined ? { gte: minYear } : {}), ...(maxYear !== undefined ? { lte: maxYear } : {}) } } : {})
  };
  const [data, total] = await Promise.all([
    prisma.movie.findMany({ where, skip, take: limit, orderBy: { [sort]: order }, include: { genre: true, director: true } }),
    prisma.movie.count({ where })
  ]);
  res.json(pageResult(data, total, page, limit));
});

const getMovie = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const movie = await prisma.movie.findUnique({ where: { id }, include: { genre: true, director: true, _count: { select: { reviews: true } } } });
  if (!movie) return res.status(404).json({ message: 'Кино олдсонгүй' });
  res.json(movie);
});
const createMovie = asyncHandler(async (req, res) => {
  const genre = await prisma.genre.findUnique({ where: { id: req.body.genreId } });
  if (!genre) return res.status(400).json({ message: 'genreId-д тохирох төрөл байхгүй', field: 'genreId' });
  if (req.body.directorId !== undefined && req.body.directorId !== null) {
    const director = await prisma.director.findUnique({ where: { id: req.body.directorId } });
    if (!director) return res.status(400).json({ message: 'directorId-д тохирох найруулагч байхгүй', field: 'directorId' });
  }
  const movie = await prisma.movie.create({ data: req.body, include: { genre: true, director: true } });
  res.status(201).json(movie);
});
const updateMovie = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  if (req.body.genreId !== undefined && !(await prisma.genre.findUnique({ where: { id: req.body.genreId } }))) return res.status(400).json({ message: 'genreId-д тохирох төрөл байхгүй', field: 'genreId' });
  if (req.body.directorId !== undefined && req.body.directorId !== null && !(await prisma.director.findUnique({ where: { id: req.body.directorId } }))) return res.status(400).json({ message: 'directorId-д тохирох найруулагч байхгүй', field: 'directorId' });
  const movie = await prisma.movie.update({ where: { id }, data: req.body, include: { genre: true, director: true } });
  res.json(movie);
});
const deleteMovie = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  await prisma.movie.delete({ where: { id } });
  res.status(204).send();
});

function relatedMovies(relation) {
  return asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const exists = relation === 'genre' ? await prisma.genre.findUnique({ where: { id } }) : await prisma.director.findUnique({ where: { id } });
    if (!exists) return res.status(404).json({ message: 'Өгөгдөл олдсонгүй' });
    const { page, limit, skip } = pagination(req.query);
    const where = relation === 'genre' ? { genreId: id } : { directorId: id };
    const [data, total] = await Promise.all([
      prisma.movie.findMany({ where, skip, take: limit, orderBy: { id: 'asc' }, include: { genre: true, director: true } }),
      prisma.movie.count({ where })
    ]);
    res.json(pageResult(data, total, page, limit));
  });
}
module.exports = { listMovies, getMovie, createMovie, updateMovie, deleteMovie, relatedMovies };
