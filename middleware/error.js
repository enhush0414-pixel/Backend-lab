module.exports = (error, req, res, next) => {
  const status = error.status || 500;
  if (status === 500) console.error(error);
  res.status(status).json({ message: status === 500 ? "Серверийн алдаа" : error.message });
};
