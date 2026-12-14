import express from "express";
import { getBooksFromDb, searchByTitle, getBookOrThrow } from "./books.js";
import { users, findUserById, removePassword } from "./users.js";

const app = express();

app.get("/books", async (req, res) => {
  const q = req.query.q;
  if (q) return res.json(searchByTitle(q));

  const books = await getBooksFromDb();
  res.json(books);
});

app.get("/books/:id", async (req, res) => {
  try {
    const book = await getBookOrThrow(Number(req.params.id));
    res.json(book);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

app.get("/users", (req, res) => {
  res.json(users.map(removePassword));
});

app.get("/users/:id", (req, res) => {
  const user = findUserById(Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(removePassword(user));
});

app.listen(3000, () => {
  console.log("Server: http://localhost:3000/books");
});
