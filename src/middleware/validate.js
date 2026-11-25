const rules = {
  genres: { name: 'string' },
  directors: { name: 'string', birthYear: 'optionalYear' },
  movies: { title: 'string', year: 'year', durationMin: 'positiveInt', description: 'optionalString', isShowing: 'boolean', genreId: 'positiveInt', directorId: 'optionalPositiveInt' },
  reviews: { rating: 'rating', comment: 'optionalString', authorName: 'string' }
};

function validate(resource) {
  return (req, res, next) => {
    const body = req.body || {};
    const schema = rules[resource];
    const allowed = Object.keys(schema);
    const unknown = Object.keys(body).find((key) => !allowed.includes(key));
    if (unknown) return res.status(400).json({ message: `Зөвшөөрөгдөөгүй талбар: ${unknown}`, field: unknown });
    const partial = req.method === 'PATCH';
    if (!partial) {
      const required = resource === 'movies' ? ['title', 'year', 'durationMin', 'genreId'] : resource === 'reviews' ? ['rating', 'authorName'] : ['name'];
      const missing = required.find((key) => body[key] === undefined);
      if (missing) return res.status(400).json({ message: `${missing} талбар шаардлагатай`, field: missing });
    }
    for (const [key, value] of Object.entries(body)) {
      const type = schema[key];
      let valid = true;
      if (type === 'string') valid = typeof value === 'string' && value.trim().length > 0;
      if (type === 'optionalString') valid = value === null || (typeof value === 'string' && (value === '' || value.trim().length > 0));
      if (type === 'boolean') valid = typeof value === 'boolean';
      if (type === 'positiveInt') valid = Number.isInteger(value) && value > 0;
      if (type === 'optionalPositiveInt') valid = value === null || (Number.isInteger(value) && value > 0);
      if (type === 'rating') valid = Number.isInteger(value) && value >= 1 && value <= 5;
      if (type === 'year') valid = Number.isInteger(value) && value >= 1900 && value <= new Date().getFullYear() + 1;
      if (type === 'optionalYear') valid = value === null || (Number.isInteger(value) && value >= 1 && value <= new Date().getFullYear() + 1);
      if (!valid) return res.status(400).json({ message: `${key} талбарын утга буруу байна`, field: key });
    }
    next();
  };
}
module.exports = validate;
