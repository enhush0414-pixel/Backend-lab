require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());
app.use("/books", require("./routes/books"));
app.use("/authors", require("./routes/authors"));
app.use(require("./middleware/error"));

app.listen(3000, () => console.log("http://localhost:3000"));
