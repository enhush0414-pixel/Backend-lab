const { z } = require("zod");

// Алхам 3: ном үүсгэх schema
const createBookSchema = z.object({
  title: z.string().trim().min(1, "title хоосон байна"),
  price: z.number({
    required_error: "price заавал байх ёстой",
    invalid_type_error: "price тоо байх ёстой",
  }).int().positive(),
  authorId: z.number().int(),
}).strict();

// Алхам 7: PATCH-д бүх талбар заавал биш
const updateBookSchema = createBookSchema.partial();

// Алхам 8: query (page, limit, sort, order, q, authorId)
const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  sort: z.enum(["id", "title", "price"]).default("id"),
  order: z.enum(["asc", "desc"]).default("asc"),
  q: z.string().trim().optional(),
  authorId: z.coerce.number().int().optional(),
});

// Алхам 8: params (/:id)
const idParams = z.object({
  id: z.coerce.number().int().positive(),
});

module.exports = {
  createBookSchema,
  updateBookSchema,
  listQuerySchema,
  idParams,
};
