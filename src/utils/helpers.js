function parseId(value) {
  if (!/^\d+$/.test(String(value)) || Number(value) < 1) {
    const error = new Error('ID нь эерэг бүхэл тоо байх ёстой');
    error.status = 400;
    throw error;
  }
  return Number(value);
}

function pagination(query) {
  const page = query.page === undefined ? 1 : Number(query.page);
  const limit = query.limit === undefined ? 10 : Number(query.limit);
  if (!Number.isInteger(page) || page < 1) throw Object.assign(new Error('page нь 1-ээс их бүхэл тоо байх ёстой'), { status: 400, field: 'page' });
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw Object.assign(new Error('limit нь 1–50 хооронд байх ёстой'), { status: 400, field: 'limit' });
  return { page, limit, skip: (page - 1) * limit };
}

function pageResult(data, total, page, limit) {
  return { data, meta: { page, limit, total, pages: Math.ceil(total / limit) } };
}

module.exports = { parseId, pagination, pageResult };
