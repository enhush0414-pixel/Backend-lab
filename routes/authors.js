const router = require("express").Router();
const { getAuthors } = require("../controllers/authors");

router.get("/", getAuthors);

module.exports = router;
