import express from "express";
import {
  books,
  findBookById,
  searchByTitle,
  getBooksFromDb,
  getBookOrThrow,
} from "./books.js";
import { users, findUserById } from "./users.js";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({ message: "Library API", version: "1.0.0" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

app.get("/profile", (req, res) => {
  res.json({ name: "Bat", role: "USER", email: "bat@example.com" });
});

app.get("/about", (req, res) => {
  res.json({ name: "Library API", version: "1.0.0", author: "Таны нэр" });
});

app.get("/students", (req, res) => {
  res.json([
    { id: 1, name: "Bat" },
    { id: 2, name: "Dorj" },
    { id: 3, name: "Sara" },
  ]);
});

app.get("/courses", (req, res) => {
  res.json([
    { id: 1, code: "BED411", title: "Backend Development" },
    { id: 2, code: "CSM101", title: "Intro to Programming" },
  ]);
});

app.get("/books", async (req, res) => {
  const q = req.query.q;
  if (q) return res.json(searchByTitle(q));

  const allBooks = await getBooksFromDb();
  res.json(allBooks);
});


app.get("/books/:id", async (req, res) => {
  try {
    const book = getBookOrThrow(Number(req.params.id));
    res.json(book);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});


function toPublicUser(user) {
  const { password, ...publicUser } = user;
  return publicUser;
}

app.get("/users", (req, res) => {
  res.json(users.map(toPublicUser));
});

app.get("/users/:id", (req, res) => {
  const user = findUserById(Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(toPublicUser(user));
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});