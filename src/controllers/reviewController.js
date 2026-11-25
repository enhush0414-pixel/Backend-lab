const prisma = require('../db');
const asyncHandler = require('../utils/asyncHandler');
const { parseId, pagination, pageResult } = require('../utils/helpers');

const listReviews = asyncHandler(async (req, res) => {
  const movieId = parseId(req.params.id);
  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) return res.status(404).json({ message: 'Кино олдсонгүй' });
  const { page, limit, skip } = pagination(req.query);
  const sort = req.query.sort || 'createdAt';
  const order = req.query.order || 'desc';
  if (!['rating', 'createdAt'].includes(sort)) throw Object.assign(new Error('sort нь rating эсвэл createdAt байна'), { status: 400, field: 'sort' });
  if (!['asc', 'desc'].includes(order)) throw Object.assign(new Error('order нь asc эсвэл desc байна'), { status: 400, field: 'order' });
  const where = { movieId };
  const [data, total] = await Promise.all([
    prisma.review.findMany({ where, skip, take: limit, orderBy: { [sort]: order } }),
    prisma.review.count({ where })
  ]);
  res.json(pageResult(data, total, page, limit));
});
const createReview = asyncHandler(async (req, res) => {
  const movieId = parseId(req.params.id);
  const movie = await prisma.movie.findUnique({ where: { id: movieId } });
  if (!movie) return res.status(404).json({ message: 'Кино олдсонгүй' });
  const review = await prisma.review.create({ data: { ...req.body, movieId } });
  res.status(201).json(review);
});
const updateReview = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const review = await prisma.review.update({ where: { id }, data: req.body });
  res.json(review);
});
const deleteReview = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  await prisma.review.delete({ where: { id } });
  res.status(204).send();
});
module.exports = { listReviews, createReview, updateReview, deleteReview };
