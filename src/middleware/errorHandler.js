module.exports = (err, req, res, next) => {
  console.error(err);
  if (err.status) return res.status(err.status).json({ message: err.message, ...(err.field ? { field: err.field } : {}) });

  if (err.code === 'P2002') return res.status(409).json({ message: 'Давхардсан өгөгдөл байна' });
  if (err.code === 'P2003' || err.code === 'P2014') return res.status(409).json({ message: 'Холбоотой өгөгдөл байгаа тул үйлдэл хийх боломжгүй' });
  if (err.code === 'P2025') return res.status(404).json({ message: 'Өгөгдөл олдсонгүй' });
  if (err.code === 'P2000' || err.code === 'P2006' || err.code === 'P2011' || err.code === 'P2012') return res.status(400).json({ message: 'Өгөгдлийн утга буруу байна' });
  res.status(500).json({ message: 'Серверийн дотоод алдаа' });
};
