const express = require("express");
const router = express.Router();

const {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/books");
const { validate } = require("../src/middleware/validate");
const {
  createBookSchema,
  updateBookSchema,
  listQuerySchema,
  idParams,
} = require("../src/schemas/book");

router.get("/", validate(listQuerySchema, "query"), getBooks);
router.get("/:id", validate(idParams, "params"), getBook);
router.post("/", validate(createBookSchema), createBook);
router.patch(
  "/:id",
  validate(idParams, "params"),
  validate(updateBookSchema),
  updateBook
);
router.delete("/:id", validate(idParams, "params"), deleteBook);

module.exports = router;
